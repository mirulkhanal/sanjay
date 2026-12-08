import { unstable_cache } from "next/cache";
import { cache } from "react";
import { YOUTUBE_PLAYLIST } from "@/lib/content";

/**
 * Reads the "ON AIR WITH SANJAY - FULL EPISODES" playlist.
 *
 * The pages need three things from it:
 *   1. The episode count YouTube prints in the header ("847 episodes").
 *   2. Every video, already in playlist order (newest first).
 *   3. A view count on each video, so the site can rank "most watched".
 *
 * YouTube's website only sends 100 videos per response. This file asks for
 * page 1, then follows a "continuation" token until the playlist ends
 * (about 9 requests for ~840 videos). The result is cached for 6 hours.
 *
 * Pages should call getPlaylistCatalogSafe(). The functions below it are
 * private. They exist because the response is a deep, untyped JSON tree
 * and TypeScript will not let us read it without checking each level.
 *
 * There is no YouTube API key in this project. A key would replace most of
 * this file with one playlistItems.list call. Until then, this reads the
 * same JSON the youtube.com playlist page uses.
 */

// The address the YouTube website itself uses to load a playlist. prettyPrint=false
// only asks for compact JSON, with no extra spaces.
const BROWSE_URL = "https://www.youtube.com/youtubei/v1/browse?prettyPrint=false";
// Which website build we claim to be. 2.20251208.01.00 is the web client from
// 8 December 2025. YouTube accepted this, and older web versions, on 8 December 2026.
// There is no published expiry. A missing version can be rejected. A version YouTube
// no longer recognizes can be rejected too. The usual break is a changed JSON shape,
// which a newer version string does not fix by itself.
const CLIENT_VERSION = "2.20251208.01.00";
// How long a successful read is reused. 6 hours. A new episode shows up after that.
const REVALIDATE_SECONDS = 60 * 60 * 6;

/** One playlist video, trimmed to the fields the site renders. */
export type PlaylistVideo = {
  id: string;
  title: string;
  duration: string | null;
  /** YouTube's own label, kept for display. Example: "3.5M views". */
  viewsText: string;
  /** viewsText turned into a number, used only for sorting. "3.5M" becomes 3500000. */
  views: number;
  /** Relative time YouTube shows. Example: "4 days ago". */
  publishedLabel: string;
  /** Pulled out of titles like "#840 - Megha Raj Poudyal". Null when the title has no #number. */
  episodeNumber: number | null;
};

/** The whole playlist after one successful read. */
export type PlaylistCatalog = {
  /** The header number, e.g. 847. This is the count the site displays. */
  count: number;
  /** ISO time of the read. Pages format this as "8 December 2026". */
  fetchedAt: string;
  /** Playlist order. Index 0 is the newest video. */
  videos: PlaylistVideo[];
};

/**
 * The identity we send with every request.
 * visitorData is empty on the first request. YouTube returns it, and page 2
 * onwards must send it back. Without it, later pages come back empty.
 */
type Client = {
  clientName: "WEB";
  clientVersion: string;
  hl: "en";
  gl: "US";
  visitorData?: string;
};

/**
 * JSON from the network is `unknown`. This narrows a value to a plain object
 * so the next line can read a property. Arrays and null come back as null.
 * Required by TypeScript. It does no YouTube work.
 */
function asRecord(value: unknown): Record<string, unknown> | null {
  if (value === null || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

/**
 * "3.5M views" -> 3500000, "67K views" -> 67000, "12 views" -> 12.
 * YouTube sends the rounded label, not an exact integer. Sorting uses this
 * number. The label itself is what the page shows.
 */
function parseViews(text: string): number {
  const match = text.replace(/,/g, "").match(/(\d*\.?\d+)\s*([KMB])?/i);
  if (!match) return 0;
  const amount = Number(match[1]);
  const unit = (match[2] || "").toUpperCase();
  const scale = unit === "K" ? 1_000 : unit === "M" ? 1_000_000 : unit === "B" ? 1_000_000_000 : 1;
  return Math.round(amount * scale);
}

/** "#840 - Megha Raj Poudyal" -> 840. Titles without a #number return null. */
function episodeNumberFromTitle(title: string): number | null {
  const match = title.match(/#\s*(\d+)/);
  return match ? Number(match[1]) : null;
}

/**
 * Walks a chunk of the video metadata and collects short display strings
 * such as "3.5M views" and "4 days ago".
 * Skips long strings and link objects (those have commandRuns). Those are
 * channel names and menu actions, not facts about the video.
 */
function collectShortText(value: unknown, out: string[]) {
  const record = asRecord(value);
  if (record) {
    if (typeof record.content === "string" && !("commandRuns" in record) && record.content.length < 80) {
      out.push(record.content);
    }
    for (const child of Object.values(record)) collectShortText(child, out);
    return;
  }
  if (Array.isArray(value)) {
    for (const child of value) collectShortText(child, out);
  }
}

/**
 * Duration sits on the thumbnail badge, several levels down:
 * contentImage -> thumbnailViewModel -> overlays[0] -> badge text "1:01:42".
 * Returns null when YouTube omits the badge. The video is still kept.
 */
function durationOf(lock: Record<string, unknown>): string | null {
  const image = asRecord(lock.contentImage);
  const thumb = asRecord(image?.thumbnailViewModel);
  const overlays = thumb?.overlays;
  const first = Array.isArray(overlays) ? asRecord(overlays[0]) : null;
  const badge = asRecord(first?.thumbnailBottomOverlayViewModel);
  const badges = badge?.badges;
  const text = Array.isArray(badges)
    ? asRecord(asRecord(badges[0])?.thumbnailBadgeViewModel)?.text
    : null;
  return typeof text === "string" ? text : null;
}

/**
 * One video block in the response is called a lockupViewModel.
 * This copies out the id, title, duration, views, and episode number.
 * Returns null for anything that is not a video, so the caller can skip it.
 */
function videoFromLockup(lock: Record<string, unknown>): PlaylistVideo | null {
  if (lock.contentType !== "LOCKUP_CONTENT_TYPE_VIDEO" || typeof lock.contentId !== "string") return null;
  const metadata = asRecord(asRecord(lock.metadata)?.lockupMetadataViewModel);
  const title = asRecord(metadata?.title)?.content;
  if (typeof title !== "string" || title.length === 0) return null;
  const texts: string[] = [];
  collectShortText(metadata?.metadata, texts);
  const viewsText = texts.find((text) => /view/i.test(text)) ?? "";
  const publishedLabel = texts.find((text) => /ago|today|yesterday/i.test(text)) ?? "";
  return {
    id: lock.contentId,
    title,
    duration: durationOf(lock),
    viewsText,
    views: parseViews(viewsText),
    publishedLabel,
    episodeNumber: episodeNumberFromTitle(title),
  };
}

/**
 * A page is a list of mixed nodes. Most nodes are videos. The last node is
 * the token for the next page. This separates those two.
 * The token path is continuationItemViewModel -> continuationCommand ->
 * innertubeCommand -> continuationCommand -> token. That path is required.
 * Sending any other token YouTube includes returns an empty page.
 */
function takeItems(nodes: unknown[]): { videos: PlaylistVideo[]; token?: string } {
  const videos: PlaylistVideo[] = [];
  let token: string | undefined;
  for (const node of nodes) {
    const record = asRecord(node);
    if (!record) continue;
    const lock = asRecord(record.lockupViewModel);
    if (lock) {
      const video = videoFromLockup(lock);
      if (video) videos.push(video);
    }
    const continuation = asRecord(
      asRecord(asRecord(asRecord(record.continuationItemViewModel)?.continuationCommand)?.innertubeCommand)
        ?.continuationCommand,
    );
    if (typeof continuation?.token === "string") token = continuation.token;
  }
  return { videos, token };
}

/**
 * Finds the visitorData string anywhere in the first response.
 * Page 2 onwards must send this back. Required for a full playlist.
 */
function findVisitor(value: unknown): string | undefined {
  const record = asRecord(value);
  if (record) {
    if (typeof record.visitorData === "string") return record.visitorData;
    for (const child of Object.values(record)) {
      const found = findVisitor(child);
      if (found) return found;
    }
    return;
  }
  if (Array.isArray(value)) {
    for (const child of value) {
      const found = findVisitor(child);
      if (found) return found;
    }
  }
}

/**
 * Finds the header string "847 episodes" and returns 847.
 * Searches the header only. Video titles are not passed in, so a title
 * cannot be mistaken for the playlist count.
 */
function findEpisodeCount(value: unknown): number | null {
  if (typeof value === "string") {
    const match = value.match(/^([\d,]+)\s+episodes$/i);
    return match ? Number(match[1].replace(/,/g, "")) : null;
  }
  if (Array.isArray(value)) {
    for (const child of value) {
      const found = findEpisodeCount(child);
      if (found) return found;
    }
    return null;
  }
  const record = asRecord(value);
  if (!record) return null;
  for (const child of Object.values(record)) {
    const found = findEpisodeCount(child);
    if (found) return found;
  }
  return null;
}

/**
 * Page 1 keeps the videos at a fixed path:
 * contents -> twoColumnBrowseResultsRenderer -> tabs[0] -> tabRenderer
 * -> content -> sectionListRenderer -> contents[0] -> itemSectionRenderer -> contents.
 * Throws if that path is missing, so a broken response is not cached as an empty playlist.
 */
function firstPageItems(data: Record<string, unknown>): unknown[] {
  const contents = asRecord(data.contents);
  const tabs = asRecord(contents?.twoColumnBrowseResultsRenderer)?.tabs;
  const tab = Array.isArray(tabs) ? asRecord(asRecord(tabs[0])?.tabRenderer) : null;
  const sections = asRecord(asRecord(tab?.content)?.sectionListRenderer)?.contents;
  const section = Array.isArray(sections) ? asRecord(sections[0]) : null;
  const items = asRecord(section?.itemSectionRenderer)?.contents;
  if (!Array.isArray(items)) throw new Error("YouTube playlist page had no videos");
  return items;
}

/**
 * Page 2+ does not repeat that path. New videos arrive on
 * onResponseReceivedActions[0].appendContinuationItemsAction.continuationItems.
 */
function continuationItems(data: Record<string, unknown>): unknown[] {
  const actions = data.onResponseReceivedActions;
  const action = Array.isArray(actions) ? asRecord(actions[0]) : null;
  const items = asRecord(action?.appendContinuationItemsAction)?.continuationItems;
  if (!Array.isArray(items)) throw new Error("YouTube playlist continuation had no videos");
  return items;
}

/**
 * One POST to YouTube's browse endpoint.
 * browseId "VL" + playlist id loads page 1.
 * continuation loads the next page.
 * cache: "no-store" keeps this fetch out of Next's own fetch cache.
 * unstable_cache below is the cache that actually stores the finished catalog.
 */
async function browse(body: { context: { client: Client }; browseId?: string; continuation?: string }) {
  const response = await fetch(BROWSE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept-Language": "en-US,en;q=0.9",
      Origin: "https://www.youtube.com",
      "User-Agent":
        "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`YouTube playlist request failed (${response.status})`);
  const data: unknown = await response.json();
  const record = asRecord(data);
  if (!record) throw new Error("YouTube playlist response was empty");
  return record;
}

/**
 * The actual read.
 * 1. Load page 1 and remember visitorData.
 * 2. Read the header count and the first 100 videos.
 * 3. Follow the continuation token, 100 videos at a time, up to 20 pages.
 * 4. Refuse a short result. If YouTube said 847 and we only got a small
 *    slice, throw. The safe wrapper then shows the last known count instead
 *    of a playlist that quietly stops at episode 740.
 */
async function loadPlaylist(): Promise<PlaylistCatalog> {
  const client: Client = {
    clientName: "WEB",
    clientVersion: CLIENT_VERSION,
    hl: "en",
    gl: "US",
  };
  const first = await browse({
    context: { client },
    browseId: `VL${YOUTUBE_PLAYLIST.id}`,
  });
  const visitorData = findVisitor(first);
  if (visitorData) client.visitorData = visitorData;

  const count = findEpisodeCount(asRecord(first.header));
  let { videos, token } = takeItems(firstPageItems(first));
  const seen = new Set(videos.map((video) => video.id));

  for (let page = 0; token && page < 20; page += 1) {
    const next = await browse({ context: { client }, continuation: token });
    const batch = takeItems(continuationItems(next));
    token = batch.token;
    for (const video of batch.videos) {
      if (seen.has(video.id)) continue;
      seen.add(video.id);
      videos.push(video);
    }
  }

  if (videos.length === 0) throw new Error("YouTube playlist returned no videos");
  // 0.9 leaves room for a few unavailable videos. 841 of 847 is accepted.
  // 100 of 847 is rejected.
  if (count && videos.length < Math.floor(count * 0.9)) {
    throw new Error(`YouTube playlist truncated at ${videos.length} of ${count}`);
  }

  return {
    count: count ?? videos.length,
    fetchedAt: new Date().toISOString(),
    videos,
  };
}

/**
 * Stores the finished catalog for 6 hours.
 * The homepage, About, Contact, and On Air all share this one cached read.
 */
export const getPlaylistCatalog = unstable_cache(loadPlaylist, ["on-air-youtube-playlist", YOUTUBE_PLAYLIST.id], {
  revalidate: REVALIDATE_SECONDS,
});

/**
 * The function pages call.
 * React cache() makes generateMetadata and the page share one read per request.
 * A failure returns null. Callers then use SITE.episodeCount and the written episodes.
 */
export const getPlaylistCatalogSafe = cache(async (): Promise<PlaylistCatalog | null> => {
  try {
    return await getPlaylistCatalog();
  } catch (error) {
    console.error("YouTube playlist fetch failed", error);
    return null;
  }
});

/** Highest view counts first. Title breaks a tie so the order stays stable. */
export function mostWatched(videos: PlaylistVideo[], limit: number) {
  return [...videos].sort((a, b) => b.views - a.views || a.title.localeCompare(b.title)).slice(0, limit);
}

/** Watch link that keeps the viewer inside this playlist. */
export function watchUrl(id: string) {
  return `https://www.youtube.com/watch?v=${id}&list=${YOUTUBE_PLAYLIST.id}`;
}

/**
 * Thumbnail URL.
 * "mq" is the small row image.
 * "hq" is the homepage latest frame and the most-watched cards.
 * List pages use plain <img> tags. The homepage latest frame uses next/image.
 * hq is used instead of maxres because every video has hq, and a missing
 * maxres image would break the homepage render.
 */
export function thumbnailUrl(id: string, size: "mq" | "hq" = "mq") {
  return `https://i.ytimg.com/vi/${id}/${size}default.jpg`;
}

/** "2026-12-08T08:20:00.000Z" -> "8 December 2026" in Kathmandu time. */
export function formatCheckedOn(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kathmandu",
  }).format(new Date(iso));
}
