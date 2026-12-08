import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import {
  GALLERY,
  GALLERY_COLLECTIONS,
  type GalleryCollection,
} from "@/lib/content";
import { breadcrumbJsonLd } from "@/lib/seo";

type Props = { searchParams: Promise<{ collection?: string }> };

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photographs of Sanjay Silwal Gupta on air, on stage, and in the field. Every picture has a caption.",
  alternates: { canonical: "/gallery" },
};

function isCollection(value: string | undefined): value is GalleryCollection {
  return value === "portraits" || value === "on-air" || value === "stage" || value === "field";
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
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span>Gallery</span>
      </nav>
      <p className="kicker">Photographs</p>
      <h1>Gallery</h1>
      <p className="dek">
        Stage, studio, and field. Every photograph has a caption.
      </p>
      <ul className="filters">
        {GALLERY_COLLECTIONS.map((item) => {
          const href = item.id === "all" ? "/gallery" : `/gallery?collection=${item.id}`;
          return (
            <li key={item.id}>
              <Link href={href} aria-current={active === item.id ? "page" : undefined}>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="gallery">
        {photos.map((photo) => (
          <figure key={photo.src}>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 1000px) 28vw, (min-width: 720px) 45vw, 100vw"
            />
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
