import { ImageResponse } from "next/og";

export const alt = "NYMBO private beta for Android";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F7F3E8",
          padding: "80px",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Top Scope / Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            width: "100%",
          }}
        >
          <div
            style={{
              fontSize: "24px",
              fontWeight: "700",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#4A2E4F",
            }}
          >
            Android · First cohort of 10 testers
          </div>
        </div>

        {/* Center Content: Headline & Tagline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          <div
            style={{
              fontSize: "76px",
              fontWeight: "900",
              color: "#171613",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            NYMBO private beta
          </div>
          <div
            style={{
              fontSize: "40px",
              fontWeight: "700",
              color: "#B5654A",
              lineHeight: 1.2,
            }}
          >
            Your household, in sync.
          </div>
        </div>

        {/* Bottom Footer: Domain reference */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontSize: "22px",
              fontWeight: "600",
              color: "#3C5B4E",
              letterSpacing: "0.02em",
            }}
          >
            aformix.com/nymbo/beta
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
