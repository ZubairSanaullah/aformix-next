import { ImageResponse } from "next/og";

export const alt = "NYMBO — Household Commitments App for Android";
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
          backgroundColor: "#171613",
          backgroundImage: "radial-gradient(circle at 85% 20%, #4A2E4F 0%, #171613 65%)",
          padding: "80px",
          fontFamily: "system-ui, sans-serif",
          color: "#F7F3E8",
        }}
      >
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
              color: "#B5654A",
            }}
          >
            An Aformix Product
          </div>
          <div
            style={{
              fontSize: "16px",
              fontWeight: "bold",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#F7F3E8",
              opacity: 0.7,
            }}
          >
            Private Beta 26 Oct
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div
            style={{
              fontSize: "80px",
              fontWeight: "900",
              color: "#F7F3E8",
              letterSpacing: "-0.02em",
              lineHeight: 1,
            }}
          >
            NYMBO
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: "700",
              color: "#F7F3E8",
              opacity: 0.95,
            }}
          >
            Your household, in sync.
          </div>
          <div
            style={{
              fontSize: "22px",
              fontWeight: "500",
              color: "#F7F3E8",
              opacity: 0.75,
              maxWidth: "800px",
              lineHeight: 1.4,
            }}
          >
            Household commitments app for Android. Recurring bills, renewals, important dates, and shared routines.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
          }}
        >
          <div
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              color: "#F7F3E8",
              backgroundColor: "#3C5B4E",
              border: "1px solid rgba(247, 243, 232, 0.25)",
              padding: "12px 28px",
              borderRadius: "9999px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Public Launch · 28 October 2026
          </div>
          <div
            style={{
              fontSize: "18px",
              color: "#F7F3E8",
              opacity: 0.65,
            }}
          >
            Android App
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
