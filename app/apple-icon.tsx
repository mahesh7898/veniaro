import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Apple touch icon — larger render of the V wordmark on a brand gradient. */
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
          background: "linear-gradient(135deg, #8b5cf6 0%, #6366f1 50%, #2563eb 100%)",
          borderRadius: 38,
          color: "white",
          fontSize: 110,
          fontWeight: 700,
          letterSpacing: "-0.04em",
        }}
      >
        V
      </div>
    ),
    { ...size },
  );
}
