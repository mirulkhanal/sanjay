"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import Image from "next/image";
import type { GalleryCollection, GalleryItem } from "@/lib/content";

const COLLECTION_LABEL: Record<GalleryCollection, string> = {
  portraits: "Portraits",
  "on-air": "On Air",
  stage: "Stage",
  field: "Field",
};

type Props = {
  photos: GalleryItem[];
};

export function GalleryMosaic({ photos }: Props) {
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const close = useCallback(() => setActive(null), []);

  const openAt = useCallback((index: number) => setActive(index), []);

  const step = useCallback(
    (delta: number) => {
      setActive((current) => {
        if (current === null || photos.length === 0) return current;
        return (current + delta + photos.length) % photos.length;
      });
    },
    [photos.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (active === null) {
      if (dialog.open) dialog.close();
      return;
    }

    if (!dialog.open) dialog.showModal();
  }, [active]);

  useEffect(() => {
    if (active === null) return;

    function onKey(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, close, step]);

  function onTilePointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (event.pointerType !== "mouse") return;

    const tile = event.currentTarget;
    const rect = tile.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    const tiltX = ((event.clientY - rect.top) / rect.height - 0.5) * -7;
    const tiltY = ((event.clientX - rect.left) / rect.width - 0.5) * 7;

    tile.style.setProperty("--mx", `${x}%`);
    tile.style.setProperty("--my", `${y}%`);
    tile.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
    tile.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
  }

  function onTilePointerLeave(event: PointerEvent<HTMLButtonElement>) {
    const tile = event.currentTarget;
    tile.style.setProperty("--mx", "50%");
    tile.style.setProperty("--my", "50%");
    tile.style.setProperty("--tilt-x", "0deg");
    tile.style.setProperty("--tilt-y", "0deg");
  }

  function onDialogKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  }

  const current = active !== null ? photos[active] : null;

  return (
    <>
      <div className="gallery-modern" role="list">
        {photos.map((photo, index) => {
          const col = index % 4;
          const row = Math.floor(index / 4);
          return (
            <button
              key={photo.src}
              type="button"
              role="listitem"
              className={`gallery-tile gallery-tile--${photo.collection} ${index % 5 === 0 ? "is-tall" : ""} ${index % 7 === 0 ? "is-wide" : ""}`}
              style={
                {
                  "--tile-i": index,
                  "--tile-col": col,
                  "--tile-row": row,
                  "--mx": "50%",
                  "--my": "50%",
                  "--tilt-x": "0deg",
                  "--tilt-y": "0deg",
                } as CSSProperties
              }
              onClick={() => openAt(index)}
              onPointerMove={onTilePointerMove}
              onPointerLeave={onTilePointerLeave}
              aria-label={`Open ${photo.caption}`}
            >
              <span className="gallery-tile-glow" aria-hidden="true" />
              <span className="gallery-tile-media">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 1000px) 30vw, (min-width: 720px) 45vw, 100vw"
                  priority={index < 4}
                />
              </span>
              <span className="gallery-tile-meta">
                <span className="gallery-tile-tag">{COLLECTION_LABEL[photo.collection]}</span>
                <span className="gallery-tile-caption">{photo.caption}</span>
              </span>
              <span className="gallery-tile-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        className="gallery-lightbox"
        aria-labelledby={titleId}
        onClose={close}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        onKeyDown={onDialogKeyDown}
      >
        {current ? (
          <div className={`gallery-lightbox-panel gallery-lightbox-panel--${current.collection}`}>
            <div className="gallery-lightbox-toolbar">
              <p id={titleId} className="gallery-lightbox-kicker">
                {COLLECTION_LABEL[current.collection]}
                <span aria-hidden="true"> · </span>
                {active !== null ? `${active + 1} / ${photos.length}` : null}
              </p>
              <button type="button" className="gallery-lightbox-close" onClick={close}>
                <span className="sr-only">Close</span>
                <span aria-hidden="true">×</span>
              </button>
            </div>

            <div className="gallery-lightbox-stage">
              <button
                type="button"
                className="gallery-lightbox-nav is-prev"
                onClick={() => step(-1)}
                aria-label="Previous photo"
              >
                ‹
              </button>
              <div className="gallery-lightbox-frame">
                <Image
                  src={current.src}
                  alt={current.alt}
                  width={current.width}
                  height={current.height}
                  sizes="100vw"
                  priority
                />
              </div>
              <button
                type="button"
                className="gallery-lightbox-nav is-next"
                onClick={() => step(1)}
                aria-label="Next photo"
              >
                ›
              </button>
            </div>

            <p className="gallery-lightbox-caption">{current.caption}</p>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
