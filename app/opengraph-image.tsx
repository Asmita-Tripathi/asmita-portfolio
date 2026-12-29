import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} · Software Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #eef4ff 0%, #f7f9fc 50%, #e6edff 100%)",
          color: "#0f172a",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg viewBox="0 0 64 64" width="96" height="96">
            <rect width="64" height="64" rx="16" fill="#0f172a" />
            <g fill="none" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 46 22.5 18 33 46M16.5 35.5h12" stroke="#ffffff" />
              <path d="M36 18h17M44.5 18v28" stroke="#4fb3fb" />
            </g>
          </svg>
          <div style={{ display: "flex", fontSize: 28, color: "#475569" }}>Portfolio</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1 }}>{site.name}</div>
          <div style={{ marginTop: 28, fontSize: 36, color: "#475569", maxWidth: 950, lineHeight: 1.3 }}>{site.tagline}</div>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          {site.focusAreas.map((area) => (
            <div
              key={area}
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 999,
                border: "2px solid #cbd5e1",
                background: "rgba(255,255,255,0.8)",
                fontSize: 26,
                color: "#334155",
              }}
            >
              {area}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
