import { ImageResponse } from "next/og";
import { getProductBySlug } from "@/constants/productsData";

export const alt = "Aformix Product";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ product: string }>;
}) {
  const { product: slug } = await params;
  const product = getProductBySlug(slug);

  const title = product?.name || "Aformix Product";
  const subtitle =
    slug === "aforden"
      ? "Field Service Management Software"
      : slug === "nymbo"
      ? "Family Organizer App"
      : product?.tagline || "Software Product";

  const status =
    slug === "aforden"
      ? "Private beta"
      : slug === "nymbo"
      ? "In development · Android"
      : product?.statusLabel || "In Development";

  if (slug === "nymbo") {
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

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#05070f",
          padding: "80px",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: "28px",
            fontWeight: "bold",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "#009FA8",
          }}
        >
          Aformix
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div
            style={{
              fontSize: "68px",
              fontWeight: "900",
              color: "#F4F1EA",
              lineHeight: 1.1,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: "36px",
              fontWeight: "600",
              color: "#94a3b8",
            }}
          >
            {subtitle}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              color: "#009FA8",
              backgroundColor: "rgba(0, 159, 168, 0.15)",
              border: "1px solid rgba(0, 159, 168, 0.3)",
              padding: "10px 24px",
              borderRadius: "9999px",
            }}
          >
            {status}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
