import { ImageResponse } from "next/og";

export const alt = "Cymurghs FRC Robot Takımı 7466 — Herkes İçin Robotik";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          padding: "72px 84px",
          flexDirection: "column",
          justifyContent: "space-between",
          color: "#f7f5f2",
          background:
            "radial-gradient(ellipse at 82% 28%, rgba(253,122,28,.28), transparent 34%), linear-gradient(135deg,#070707 0%,#17120f 58%,#050505 100%)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, color: "#ff7a1a", fontSize: 26, letterSpacing: 8 }}>
          <span>CYMURGHS</span><span style={{ color: "#777" }}>//</span><span style={{ color: "#ddd" }}>ROBOTICS</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ color: "#ff7a1a", fontSize: 28, letterSpacing: 4 }}>FIRST ROBOTICS COMPETITION</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 24, fontSize: 86, fontWeight: 700, letterSpacing: -3 }}>
            <span>FRC TEAM</span><span style={{ color: "#ff7a1a", fontSize: 132 }}>7466</span>
          </div>
          <div style={{ color: "#d0cbc6", fontSize: 34 }}>Robotics for Everyone · Türkiye</div>
        </div>
        <div style={{ display: "flex", width: 108, height: 5, background: "linear-gradient(90deg,#ff7a1a,#3289f5)" }} />
      </div>
    ),
    { ...size },
  );
}
