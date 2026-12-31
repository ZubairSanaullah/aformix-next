import React from "react";
import "@/styles/products.css";

export default function NymboLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      data-brand="nymbo"
      className="nymbo-light-root min-h-screen bg-[#FBF8F1] text-[#171613]"
      style={{
        colorScheme: "light",
        backgroundColor: "#FBF8F1",
        color: "#171613",
      }}
    >
      {children}
    </div>
  );
}
