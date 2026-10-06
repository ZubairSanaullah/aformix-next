import React from "react";
import type { HeroVariant } from "@/constants/serviceNav";

interface ServiceHeroIllustrationProps {
  variant: HeroVariant;
}

const ServiceHeroIllustration: React.FC<ServiceHeroIllustrationProps> = () => {
  return (
    <div className="w-full max-w-[460px] mx-auto relative group">
      {/* Folio Stage Frame matching homepage stage plate */}
      <div className="relative rounded-3xl overflow-hidden bg-[#11134D] border border-[rgba(17,19,77,0.18)] shadow-2xl p-3 sm:p-4 transition-transform duration-500 hover:-translate-y-1">
        {/* Folio Header Plate */}
        <div className="flex items-center justify-between pb-3 px-2 border-b border-white/10 mb-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E05252]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#009FA8]" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono tracking-widest uppercase text-white/60">
              SYS.SPEC // ACTIVE
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#009FA8] animate-pulse" />
          </div>
        </div>

        {/* Video container */}
        <div className="relative rounded-2xl overflow-hidden bg-[#0A0B2C] flex items-center justify-center aspect-[4/5] sm:aspect-square">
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

        {/* Folio Bottom Plate */}
        <div className="flex items-center justify-between pt-3 px-2 text-[10px] font-mono uppercase text-white/60">
          <span className="flex items-center gap-1.5">
            <span className="text-[#009FA8] font-bold">●</span> AFORMIX PRODUCT STUDIO
          </span>
          <span className="text-white/40">STAGE // PRODUCTION</span>
        </div>
      </div>
    </div>
  );
};

export default ServiceHeroIllustration;

