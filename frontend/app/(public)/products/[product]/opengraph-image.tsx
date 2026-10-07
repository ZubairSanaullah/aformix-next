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
