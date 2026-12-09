import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

const RING_DOTS = Array.from({ length: 12 }).map((_, i) => {
  const angle = (i / 12) * Math.PI * 2;
  return {
    x: 90 + Math.cos(angle) * 52,
    y: 90 + Math.sin(angle) * 52,
    mint: i % 2 === 0,
  };
});

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0B0D0C",
          position: "relative",
        }}
      >
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: "50%",
            border: "2px solid rgba(130, 201, 176, 0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 16,
              height: 16,
              borderRadius: "50%",
              background: "#F7F6F2",
            }}
          />
        </div>
        {RING_DOTS.map((d, idx) => (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: d.x - 5,
              top: d.y - 5,
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: d.mint ? "#82C9B0" : "#F7F6F2",
            }}
          />
        ))}
      </div>
    ),
    { ...size }
  );
}
