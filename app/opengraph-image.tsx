import { ImageResponse } from "next/og";
import { SITE } from "@/constants/site";

export const runtime = "edge";
export const alt = "Veniaro, AI systems that automate your business operations";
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
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 40, letterSpacing: "-0.02em" }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: "linear-gradient(135deg, #8b5cf6, #2563eb)",
            }}
          />
          Veniaro
        </div>
        <div style={{ fontSize: 68, lineHeight: 1.1, maxWidth: 900, letterSpacing: "-0.02em" }}>
          Digital products, engineered like{" "}
          <span style={{ color: "#a78bfa" }}>couture</span>.
        </div>
        <div style={{ fontSize: 28, color: "#9ca3af" }}>{SITE.url.replace("https://", "")}</div>
      </div>
    ),
    { ...size },
  );
}
