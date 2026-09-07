'use client';

import React from "react";
import dynamic from "next/dynamic";

const CookieConsent = dynamic(() => import("@/components/CookieConsent"), {
  ssr: false,
});
const WhatsAppBtn = dynamic(() => import("@/components/WhatsAppBtn"), {
  ssr: false,
});
const OrbitAI = dynamic(() => import("@/components/OrbitAI"), {
  ssr: false,
});

export default function FloatingWidgets() {
  return (
    <>
      <CookieConsent />
      <WhatsAppBtn />
      <OrbitAI />
    </>
  );
}
