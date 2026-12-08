import type { Metadata } from "next";
import Link from "next/link";
import { GalleryMosaic } from "@/components/gallery-mosaic";
import { JsonLd } from "@/components/json-ld";
import {
  GALLERY,
  GALLERY_COLLECTIONS,
  SITE,
  type GalleryCollection,
} from "@/lib/content";
import { breadcrumbJsonLd, galleryPageJsonLd } from "@/lib/seo";

type Props = { searchParams: Promise<{ collection?: string }> };

function isCollection(value: string | undefined): value is GalleryCollection {
  return value === "portraits" || value === "on-air" || value === "stage" || value === "field";
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { collection } = await searchParams;
  const active = isCollection(collection) ? collection : "all";
  const label =
    GALLERY_COLLECTIONS.find((item) => item.id === active)?.label ?? "All";
  const path = active === "all" ? "/gallery" : `/gallery?collection=${active}`;
  const title =
    active === "all"
      ? "Gallery"
      : `${label} photos of Sanjay Silwal Gupta`;
  const description =
    active === "all"
      ? "Photographs of Sanjay Silwal Gupta on air, on stage, and in the field. Every picture has a caption."
      : `${label} photographs of Sanjay Silwal Gupta — stage, studio, and field work from Kathmandu and beyond.`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} · ${SITE.show}`,
      description,
      url: `${SITE.url}${path}`,
    },
  };
}

export default async function GalleryPage({ searchParams }: Props) {
  const { collection } = await searchParams;
  const active = isCollection(collection) ? collection : "all";
  const photos = GALLERY.filter((item) => active === "all" || item.collection === active);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
      />
      {active === "all" ? <JsonLd data={galleryPageJsonLd()} /> : null}

      <header className="page-hero gallery-hero">
        <p className="kicker">Photographs</p>
        <h1>Gallery</h1>
        <p className="dek">
          Stage, studio, and field. Hover to tilt, click to open — {photos.length} shot
          {photos.length === 1 ? "" : "s"}
          {active !== "all" ? ` in ${active.replace("-", " ")}` : ""}.
        </p>
        <ul className="filters gallery-filters">
          {GALLERY_COLLECTIONS.map((item) => {
            const href = item.id === "all" ? "/gallery" : `/gallery?collection=${item.id}`;
            const count =
              item.id === "all"
                ? GALLERY.length
                : GALLERY.filter((photo) => photo.collection === item.id).length;
            return (
              <li key={item.id}>
                <Link
                  href={href}
                  className={`gallery-filter gallery-filter--${item.id}`}
                  aria-current={active === item.id ? "page" : undefined}
                >
                  <span>{item.label}</span>
                  <em>{count}</em>
                </Link>
              </li>
            );
          })}
        </ul>
      </header>

      <GalleryMosaic photos={photos} />
    </>
  );
}
