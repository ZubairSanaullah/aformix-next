'use client';

import React from "react";
import dynamic from "next/dynamic";

const CookieConsent = dynamic(() => import("@/components/CookieConsent"), {
  ssr: false,
});
const WhatsAppBtn = dynamic(() => import("@/components/WhatsAppBtn"), {
  ssr: false,
});
const CustomCursor = dynamic(() => import("@/components/CustomCursor"), {
  ssr: false,
});

export default function FloatingWidgets() {
  return (
    <>
      <CustomCursor />
      <CookieConsent />
      <WhatsAppBtn />
    </>
  );
}

