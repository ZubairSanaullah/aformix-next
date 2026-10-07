import { ImageResponse } from "next/og";

export const alt = "Aformix — Software products, systems, and IP";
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
          justifyContent: "center",
          alignItems: "flex-start",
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
            marginBottom: "28px",
          }}
        >
          Aformix
        </div>
        <div
          style={{
            fontSize: "64px",
            fontWeight: "900",
            color: "#F4F1EA",
            lineHeight: 1.15,
            maxWidth: "960px",
          }}
        >
          Software products, systems, and IP
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
