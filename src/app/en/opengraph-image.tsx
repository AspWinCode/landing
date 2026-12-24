import { ImageResponse } from "next/og";

export const alt = "TirSkix Academy — Live online coding for kids";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", background: "linear-gradient(135deg,#170e30,#3d0f66)", display: "flex", padding: 80, flexDirection: "column", justifyContent: "center", color: "white" }}>
      <div style={{ display: "flex", fontSize: 28, color: "#d4b4f3", fontWeight: 700, marginBottom: 36 }}>TirSkix Academy · Live online · Grade 3+</div>
      <div style={{ display: "flex", fontSize: 70, lineHeight: 1.1, fontWeight: 800, maxWidth: 1000 }}>Learn to code. Think like an engineer.</div>
      <div style={{ display: "flex", fontSize: 34, color: "#ead9f9", marginTop: 35 }}>Math · Algorithms · Real projects · Free introductory lesson</div>
    </div>,
    size,
  );
}
