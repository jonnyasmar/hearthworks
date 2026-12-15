import { ImageResponse } from "next/og";

export const alt = "Hearthworks — Independent software studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Hearthworks has no logo or brand image yet, so the share card is the
// site's own hero rendered as an image: same wordmark, tagline and amber
// accent as the home page, nothing new.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "#0a0a0a",
          color: "#f5f5f5",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 7,
              background: "#f59e0b",
            }}
          />
          <div
            style={{
              fontSize: 26,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#a3a3a3",
            }}
          >
            Independent software studio · United States
          </div>
        </div>
        <div
          style={{
            marginTop: 36,
            fontSize: 160,
            fontWeight: 600,
            letterSpacing: -4,
          }}
        >
          Hearthworks
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 38,
            lineHeight: 1.35,
            color: "#a3a3a3",
            maxWidth: 900,
          }}
        >
          We design, build, and operate our own software.
        </div>
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background: "#f59e0b",
            opacity: 0.5,
          }}
        />
      </div>
    ),
    { ...size },
  );
}
