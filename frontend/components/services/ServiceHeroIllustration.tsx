import React from "react";
import type { HeroVariant } from "@/constants/serviceNav";

interface ServiceHeroIllustrationProps {
  variant: HeroVariant;
}

const ServiceHeroIllustration: React.FC<ServiceHeroIllustrationProps> = () => {
  return (
    <div className="hero-right w-full h-full min-h-[400px]">
      {/* Animated Glowing Rings */}
      <div className="glowing-rings-container" aria-hidden="true">
        <div className="glowing-rings-inner">
          <div className="glowing-ring glowing-ring--1" />
        </div>
      </div>

      {/* Decorative Visual Wrapper */}
      <div className="mascot-outer-container">
        <div className="mascot-wrapper">
          <video
            src="/vid/orbit-2.mp4"
            className="mascot-video-element overflow-hidden object-cover"
            style={{ borderRadius: "30px" }}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
            tabIndex={-1}
            poster="/images/orbit-poster.webp"
          />
        </div>
      </div>
    </div>
  );
};

export default ServiceHeroIllustration;

