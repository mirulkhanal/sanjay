import { ImageResponse } from "next/og";
import { SITE } from "@/lib/content";
import { getPlaylistCatalogSafe } from "@/lib/youtube-playlist";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "On Air with Sanjay Silwal Gupta, podcast host from Kathmandu";
/** Must be a literal — Next.js cannot statically analyze imported revalidate values. */
export const revalidate = 21600;

export default async function OpenGraphImage() {
  const catalog = await getPlaylistCatalogSafe();
  const episodeCount = catalog?.count ?? SITE.episodeCount;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#000000",
          color: "#f4f4f4",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 18, height: 18, background: "#c40018" }} />
          <div style={{ fontSize: 28, letterSpacing: 6, fontWeight: 700 }}>ON AIR</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 68, fontWeight: 600, lineHeight: 1.05, letterSpacing: -2 }}>
            Sanjay Silwal Gupta
          </div>
          <div style={{ fontSize: 30, color: "#d0d0d0" }}>
            {`Podcast host from Kathmandu · ${episodeCount} episodes`}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
