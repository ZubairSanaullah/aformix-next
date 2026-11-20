import React from "react";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "@/styles/products.css";
import CookieConsent from "@/components/CookieConsent";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-nymbo-sans",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-nymbo-mono",
  display: "swap",
});

export default function NymboBetaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      data-brand="nymbo"
      className={`${plusJakarta.variable} ${geistMono.variable} font-sans min-h-screen overflow-x-clip`}
      style={{
        colorScheme: "light",
        backgroundColor: "var(--nymbo-ivory)",
        color: "var(--nymbo-dark)",
      }}
    >
      {children}
      <CookieConsent />
    </div>
  );
}
