import { ImageResponse } from "next/og";
import { SITE } from "@/constants/site";

export const runtime = "edge";
export const alt = SITE.defaultTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Branded OpenGraph card generated at the edge. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b0b0f",
          backgroundImage:
            "radial-gradient(1000px 500px at 15% -10%, rgba(139,92,246,0.35), transparent), radial-gradient(900px 500px at 100% 110%, rgba(37,99,235,0.3), transparent)",
          padding: 80,
          color: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            fontSize: 40,
            letterSpacing: "-0.02em",
          }}
        >
          {/* Official Veniaro "V" wordmark, inline so it renders crisply */}
          <svg
            viewBox="0 0 64 64"
            width={56}
            height={56}
            style={{ display: "block" }}
          >
            <defs>
              <linearGradient id="vGradOg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="55%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>
            <path
              d="M 16 16 L 26 16 L 32 36 L 38 16 L 48 16 L 36 48 L 28 48 Z"
              fill="url(#vGradOg)"
            />
            <rect x="50" y="12" width="3" height="3" fill="#a855f7" />
            <rect x="46" y="20" width="3" height="3" fill="#7c3aed" />
            <rect x="42" y="14" width="2.5" height="2.5" fill="#60a5fa" />
            <rect x="48" y="26" width="2.5" height="2.5" fill="#60a5fa" />
            <rect x="44" y="30" width="2" height="2" fill="#a855f7" />
            <rect x="50" y="34" width="2" height="2" fill="#a78bfa" />
            <rect x="46" y="38" width="1.5" height="1.5" fill="#c4b5fd" />
          </svg>
          Veniaro
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 78,
            lineHeight: 1.1,
            maxWidth: 900,
            letterSpacing: "-0.02em",
          }}
        >
          Websites, apps &
          <span style={{ color: "#a78bfa" }}>AI automation.</span>
        </div>
        <div style={{ fontSize: 28, color: "#9ca3af" }}>
          {SITE.url.replace("https://", "")}
        </div>
      </div>
    ),
    { ...size },
  );
}
