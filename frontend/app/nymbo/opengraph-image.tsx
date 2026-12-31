import { ImageResponse } from "next/og";

export const alt = "NYMBO: household app for Android APK, public beta";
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
          color: "#171613",
        }}
      >
        {/* Top Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "#4A2E4F",
            }}
          >
            AN AFORMIX PRODUCT
          </div>
        </div>

        {/* Center Block: Title & Tagline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          <div
            style={{
              fontSize: "96px",
              fontWeight: "900",
              color: "#171613",
              letterSpacing: "-0.03em",
              lineHeight: 1,
            }}
          >
            NYMBO
          </div>
          <div
            style={{
              fontSize: "44px",
              fontWeight: "800",
              color: "#B5654A",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            Your household, in sync.
          </div>
        </div>

        {/* Bottom Bar: Status & URL */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              fontSize: "22px",
              fontWeight: "700",
              color: "#4A2E4F",
            }}
          >
            Android APK, public beta
          </div>
          <div
            style={{
              fontSize: "20px",
              fontWeight: "600",
              color: "#3C5B4E",
              letterSpacing: "0.05em",
            }}
          >
            aformix.com/nymbo
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
