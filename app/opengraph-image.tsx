import { ImageResponse } from "next/og";

export const alt = "facet — one crystal, many faces";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #0a1122 0%, #05060a 60%)",
        color: "white",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 150,
          width: 200,
          height: 200,
          transform: "rotate(45deg)",
          borderRadius: 32,
          background: "linear-gradient(135deg, #8ec5ff, #b98eff 50%, #8effc8)",
          opacity: 0.9,
        }}
      />
      <div style={{ display: "flex", fontSize: 128, fontWeight: 300, zIndex: 1 }}>facet</div>
      <div
        style={{
          display: "flex",
          marginTop: 12,
          fontSize: 26,
          letterSpacing: 10,
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.6)",
          zIndex: 1,
        }}
      >
        one crystal · many faces
      </div>
    </div>,
    { ...size },
  );
}
