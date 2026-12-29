import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0f172a" }}>
        <svg viewBox="0 0 64 64" width="180" height="180">
          <g fill="none" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 46 22.5 18 33 46M16.5 35.5h12" stroke="#ffffff" />
            <path d="M36 18h17M44.5 18v28" stroke="#4fb3fb" />
          </g>
        </svg>
      </div>
    ),
    size,
  );
}
