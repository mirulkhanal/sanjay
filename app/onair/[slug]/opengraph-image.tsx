import { ImageResponse } from "next/og";
import { getEpisode, guestLine } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "On Air episode";

export default async function EpisodeImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const episode = getEpisode(slug);
  const number = episode ? String(episode.number) : "On Air";
  const title = episode ? guestLine(episode.guests) : "Sanjay Silwal Gupta";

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
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 4, color: "#ff2a2a" }}>
          ON AIR · #{number}
        </div>
        <div style={{ display: "flex", fontSize: 60, fontWeight: 600, lineHeight: 1.08, letterSpacing: -1 }}>
          {title}
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#d0d0d0" }}>
          On Air with Sanjay Silwal Gupta
        </div>
      </div>
    ),
    { ...size },
  );
}
