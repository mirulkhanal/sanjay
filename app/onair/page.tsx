import type { Metadata } from "next";
import { Suspense } from "react";
import { JsonLd } from "@/components/json-ld";
import { PlatformLinks } from "@/components/platform-links";
import { PlaylistPager } from "@/components/playlist-pager";
import { Reveal } from "@/components/reveal";
import { MostWatched } from "@/components/youtube-videos";
import { SITE, YOUTUBE_PLAYLIST } from "@/lib/content";
import { breadcrumbJsonLd, podcastSeriesJsonLd } from "@/lib/seo";
import {
  formatCheckedOn,
  getPlaylistCatalogSafe,
  mostWatched,
} from "@/lib/youtube-playlist";

/** Must be a literal — Next.js cannot statically analyze imported revalidate values. */
export const revalidate = 21600;

type Props = {
  searchParams: Promise<{ q?: string; page?: string }>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { q } = await searchParams;
  const catalog = await getPlaylistCatalogSafe();
  const count = catalog?.count ?? SITE.episodeCount;
  const title = "On Air episodes";
  const description = `Watch On Air with Sanjay Silwal Gupta — ${count} bilingual video podcast episodes from Kathmandu, newest first on YouTube.`;
  return {
    title,
    description,
    alternates: { canonical: "/onair" },
    robots: q ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title: `${title} · ${SITE.show}`,
      description,
      url: `${SITE.url}/onair`,
    },
  };
}

export default async function OnAirPage({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  const query = q.trim().toLowerCase();
  const catalog = await getPlaylistCatalogSafe();
  const count = catalog?.count ?? SITE.episodeCount;
  const checkedOn = catalog ? formatCheckedOn(catalog.fetchedAt) : SITE.episodeCountAsOf;
  const playlistVideos = catalog
    ? catalog.videos.filter((video) => video.title.toLowerCase().includes(query))
    : [];

  return (
    <>
      <JsonLd data={podcastSeriesJsonLd(count)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "On Air", path: "/onair" },
        ])}
      />

      <header className="page-hero onair-hero">
        <p className="kicker">The show</p>
        <h1>On Air</h1>
        <p className="page-hero-tag">
          With <em>Sanjay Silwal Gupta</em>
        </p>
        <p className="dek">
          {catalog
            ? `${count.toLocaleString("en-US")} episodes in the YouTube playlist, read on ${checkedOn}. Newest first.`
            : `${count.toLocaleString("en-US")} episodes last checked on ${checkedOn}. The YouTube playlist could not be read just now.`}
        </p>
        <PlatformLinks playlist />
      </header>

      <Reveal as="section" className="section onair-search-band">
        <form className="search onair-search" action="/onair" method="get" role="search">
          <label className="sr-only" htmlFor="q">
            Search guests
          </label>
          <input
            id="q"
            name="q"
            type="search"
            defaultValue={q}
            placeholder="Search a guest — Balen Shah, Chaudhary…"
          />
          <button className="btn primary" type="submit">
            Search
          </button>
        </form>
      </Reveal>

      {catalog && query.length === 0 ? (
        <Reveal as="section" className="section" delay={40}>
          <div className="section-head">
            <h2>Most watched</h2>
            <a href={YOUTUBE_PLAYLIST.href} rel="noopener noreferrer">
              YouTube playlist
            </a>
          </div>
          <p className="muted">Ranked by the view counts YouTube shows on this playlist.</p>
          <MostWatched videos={mostWatched(catalog.videos, 6)} />
        </Reveal>
      ) : null}

      {catalog ? (
        <Reveal as="section" className="section" delay={60}>
          <div className="section-head">
            <h2>{query ? "Matching videos" : "Latest to oldest"}</h2>
            <a href={YOUTUBE_PLAYLIST.href} rel="noopener noreferrer">
              Open on YouTube
            </a>
          </div>
          <p className="muted">
            {playlistVideos.length.toLocaleString("en-US")}{" "}
            {playlistVideos.length === 1 ? "video" : "videos"}
            {query ? " matched that search." : " · 12 per page."}
          </p>
          <Suspense fallback={<p className="muted">Loading playlist…</p>}>
            <PlaylistPager videos={playlistVideos} query={q.trim()} />
          </Suspense>
        </Reveal>
      ) : (
        <Reveal as="section" className="section">
          <p className="note">
            The playlist could not be loaded right now.{" "}
            <a href={YOUTUBE_PLAYLIST.href} rel="noopener noreferrer">
              Open it on YouTube
            </a>
            .
          </p>
        </Reveal>
      )}
    </>
  );
}
