"use client";

import React, { useRef, useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

interface BetaFormFrameProps {
  src: string;
  title: string;
}

export default function BetaFormFrame({ src, title }: BetaFormFrameProps) {
  const loadCountRef = useRef(0);
  const isMountedRef = useRef(false);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const handleLoad = () => {
    if (!isMountedRef.current) return;
    loadCountRef.current += 1;
    trackEvent("nymbo_beta_form_frame_load", {
      load_count: loadCountRef.current,
    });
  };

  return (
    <iframe
      src={src}
      title={title}
      width="100%"
      height="900"
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      data-slot="google-form-embed"
      className="w-full h-[900px] rounded-2xl border border-[var(--nymbo-border-light)] bg-white shadow-sm block"
      style={{ height: "900px" }}
      onLoad={handleLoad}
    />
  );
}
