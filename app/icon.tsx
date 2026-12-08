import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#000000",
          display: "flex",
          alignItems: "flex-start",
        }}
      >
        <div style={{ width: 32, height: 8, background: "#c40018" }} />
      </div>
    ),
    { ...size },
  );
}
