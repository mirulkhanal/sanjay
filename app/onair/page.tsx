import type { Metadata } from "next";
import Link from "next/link";
import { EpisodeList } from "@/components/episode-list";
import { JsonLd } from "@/components/json-ld";
import { MostWatched, YoutubeVideoList } from "@/components/youtube-videos";
import { PLATFORMS, SITE, TOPICS, YOUTUBE_PLAYLIST, filterEpisodes, isTopic } from "@/lib/content";
import { breadcrumbJsonLd, podcastSeriesJsonLd } from "@/lib/seo";
import {
  formatCheckedOn,
  getPlaylistCatalogSafe,
  mostWatched,
} from "@/lib/youtube-playlist";

export const revalidate = 21600;

type Props = {
  searchParams: Promise<{ q?: string; topic?: string }>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { q } = await searchParams;
  const catalog = await getPlaylistCatalogSafe();
  const count = catalog?.count ?? SITE.episodeCount;
  return {
    title: "On Air episodes",
    description: `The YouTube playlist of On Air with Sanjay Silwal Gupta, ${count} episodes, newest first, plus the written episode pages.`,
    alternates: { canonical: "/onair" },
    robots: q ? { index: false, follow: true } : { index: true, follow: true },
  };
}

export default async function OnAirPage({ searchParams }: Props) {
  const { q = "", topic = "" } = await searchParams;
  const activeTopic = isTopic(topic) ? topic : undefined;
  const query = q.trim().toLowerCase();
  const catalog = await getPlaylistCatalogSafe();
  const count = catalog?.count ?? SITE.episodeCount;
  const checkedOn = catalog ? formatCheckedOn(catalog.fetchedAt) : SITE.episodeCountAsOf;
  const playlistVideos = catalog
    ? catalog.videos.filter((video) => video.title.toLowerCase().includes(query))
    : [];
  const episodes = filterEpisodes(q, activeTopic);

  return (
    <>
      <JsonLd data={podcastSeriesJsonLd(count)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "On Air", path: "/onair" },
        ])}
      />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span>On Air</span>
      </nav>
      <p className="kicker">The show</p>
      <h1>On Air with Sanjay Silwal Gupta</h1>
      <p className="dek">
        {catalog
          ? `${count.toLocaleString("en-US")} episodes in the YouTube playlist, read on ${checkedOn}. Newest first. Search a guest to narrow the list.`
          : `${count.toLocaleString("en-US")} episodes last checked on ${checkedOn}. The YouTube playlist could not be read just now.`}
      </p>
      <ul className="platforms buttons">
        {PLATFORMS.map((item) => (
          <li key={item.href}>
            <a className="btn" href={item.href} rel="noopener noreferrer">
              {item.label}
            </a>
          </li>
        ))}
        <li>
          <a className="btn" href={YOUTUBE_PLAYLIST.href} rel="noopener noreferrer">
            Full playlist
          </a>
        </li>
      </ul>

      <form className="search" action="/onair" method="get" role="search">
        <label className="sr-only" htmlFor="q">
          Search guests
        </label>
        <input
          id="q"
          name="q"
          type="search"
          defaultValue={q}
          placeholder="Search a guest, Balen Shah, Chaudhary…"
        />
        {activeTopic ? <input type="hidden" name="topic" value={activeTopic} /> : null}
        <button className="btn" type="submit">
          Search
        </button>
      </form>

      {catalog && query.length === 0 ? (
        <section className="section">
          <div className="section-head">
            <h2>Most watched</h2>
            <a href={YOUTUBE_PLAYLIST.href} rel="noopener noreferrer">
              YouTube playlist
            </a>
          </div>
          <p className="muted">Ranked by the view counts YouTube shows on this playlist.</p>
          <MostWatched videos={mostWatched(catalog.videos, 6)} />
        </section>
      ) : null}

      {catalog ? (
        <section className="section">
          <div className="section-head">
            <h2>{query ? "Matching videos" : "Latest to oldest"}</h2>
            <a href={YOUTUBE_PLAYLIST.href} rel="noopener noreferrer">
              Open on YouTube
            </a>
          </div>
          <p className="muted">
            {playlistVideos.length.toLocaleString("en-US")}{" "}
            {playlistVideos.length === 1 ? "video" : "videos"}
            {query ? " matched that search." : " in the playlist, newest first."}
          </p>
          <YoutubeVideoList videos={playlistVideos} />
        </section>
      ) : null}

      <section className="section">
        <div className="section-head">
          <h2>Episode pages</h2>
          <Link href="/onair">All pages</Link>
        </div>
        <p className="muted">
          Written pages for conversations people look up by guest. Each one has its own address.
        </p>
        <ul className="filters">
          <li>
            <Link href="/onair" aria-current={!activeTopic ? "page" : undefined}>
              All
            </Link>
          </li>
          {Object.entries(TOPICS).map(([id, topicItem]) => (
            <li key={id}>
              <Link href={`/onair/topic/${id}`} aria-current={activeTopic === id ? "page" : undefined}>
                {topicItem.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="muted">
          {episodes.length} episode {episodes.length === 1 ? "page" : "pages"} in this view.
        </p>
        <EpisodeList episodes={episodes} />
      </section>
    </>
  );
}
