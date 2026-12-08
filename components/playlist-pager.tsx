"use client";

import { useEffect, useMemo, useState, useTransition, type CSSProperties } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { thumbnailUrl, videoMeta, watchUrl, type PlaylistVideo } from "@/lib/youtube-playlist";

const PAGE_SIZE = 12;

export function PlaylistPager({
  videos,
  query = "",
}: {
  videos: PlaylistVideo[];
  query?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();
  const totalPages = Math.max(1, Math.ceil(videos.length / PAGE_SIZE));
  const rawPage = Number(searchParams.get("page") ?? "1");
  const page = Number.isFinite(rawPage) ? Math.min(Math.max(1, Math.floor(rawPage)), totalPages) : 1;
  const [visible, setVisible] = useState(true);

  const pageVideos = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return videos.slice(start, start + PAGE_SIZE);
  }, [page, videos]);

  useEffect(() => {
    setVisible(false);
    const id = window.setTimeout(() => setVisible(true), 40);
    return () => window.clearTimeout(id);
  }, [page, query]);

  function goTo(nextPage: number) {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (nextPage > 1) params.set("page", String(nextPage));
    const qs = params.toString();
    startTransition(() => {
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    });
    const target = document.getElementById("playlist-grid");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (videos.length === 0) {
    return <p className="note">No video in this playlist matches that search.</p>;
  }

  const windowStart = Math.max(1, page - 2);
  const windowEnd = Math.min(totalPages, windowStart + 4);
  const pages = Array.from({ length: windowEnd - windowStart + 1 }, (_, i) => windowStart + i);

  return (
    <div className="playlist-pager">
      <div
        id="playlist-grid"
        className={`playlist-grid ${visible ? "is-visible" : ""}`}
        aria-live="polite"
      >
        {pageVideos.map((video, index) => (
          <a
            className="playlist-card"
            key={video.id}
            href={watchUrl(video.id)}
            rel="noopener noreferrer"
            style={{ "--card-i": index } as CSSProperties}
          >
            <span className="playlist-card-media">
              <img
                src={thumbnailUrl(video.id, "hq")}
                alt=""
                width={480}
                height={360}
                loading="lazy"
                decoding="async"
              />
            </span>
            <span className="playlist-card-copy">
              <strong>{video.title}</strong>
              <small>{videoMeta(video)}</small>
            </span>
          </a>
        ))}
      </div>

      <nav className="pager" aria-label="Playlist pages">
        <button
          className="pager-btn"
          type="button"
          disabled={page <= 1}
          onClick={() => goTo(page - 1)}
        >
          Prev
        </button>
        <div className="pager-pages">
          {windowStart > 1 ? (
            <>
              <button className="pager-num" type="button" onClick={() => goTo(1)}>
                1
              </button>
              {windowStart > 2 ? <span className="pager-ellipsis">…</span> : null}
            </>
          ) : null}
          {pages.map((num) => (
            <button
              key={num}
              className="pager-num"
              type="button"
              aria-current={num === page ? "page" : undefined}
              onClick={() => goTo(num)}
            >
              {num}
            </button>
          ))}
          {windowEnd < totalPages ? (
            <>
              {windowEnd < totalPages - 1 ? <span className="pager-ellipsis">…</span> : null}
              <button className="pager-num" type="button" onClick={() => goTo(totalPages)}>
                {totalPages}
              </button>
            </>
          ) : null}
        </div>
        <button
          className="pager-btn"
          type="button"
          disabled={page >= totalPages}
          onClick={() => goTo(page + 1)}
        >
          Next
        </button>
      </nav>
      <p className="pager-meta muted">
        Page {page} of {totalPages} · {(page - 1) * PAGE_SIZE + 1}–
        {Math.min(page * PAGE_SIZE, videos.length)} of {videos.length.toLocaleString("en-US")}
      </p>
    </div>
  );
}
