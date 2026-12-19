import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#121318",
          color: "#f0c46c",
          fontSize: 38,
          fontWeight: 800,
          letterSpacing: "-0.02em",
          border: "2px solid #dea04a",
        }}
      >
        A
      </div>
    ),
    { ...size }
  );
}
