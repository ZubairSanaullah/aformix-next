import { ImageResponse } from "next/og";
import { getResourceBySlug } from "@/lib/resources";

export const alt = "Aformix Resource";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);

  const title = resource?.title || "Aformix Resource";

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
          Aformix Resources
        </div>
        <div
          style={{
            fontSize: "56px",
            fontWeight: "900",
            color: "#F4F1EA",
            lineHeight: 1.2,
            maxWidth: "1000px",
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: "22px",
            color: "#94a3b8",
          }}
        >
          Free Guide &amp; Resources • Aformix
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
