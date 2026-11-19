'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Clock,
} from 'lucide-react';
import { NYMBO_MEDIA_ITEMS } from '@/constants/nymboListingData';
import { NymboMediaItem } from '@/types/nymbo-listing';

export default function PlayStoreMediaGallery() {
  const [selectedItem, setSelectedItem] = useState<NymboMediaItem | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Close modal on Escape
  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  const handleScroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const scrollAmount = 320;
    scrollContainerRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section className="w-full my-6 sm:my-8" aria-labelledby="media-gallery-heading">
      <div className="flex items-center justify-between mb-4 gap-3">
        <div className="min-w-0 flex-1">
          <h2
            id="media-gallery-heading"
            className="text-base sm:text-lg md:text-xl font-bold text-[#171613] tracking-tight"
          >
            Media & Previews
          </h2>
          <p className="text-[11px] sm:text-xs text-[#171613]/70 mt-0.5 leading-relaxed">
            Official artwork concept. Actual Android screen captures and video will be published upon signed build verification.
          </p>
        </div>

        {/* Carousel Arrow Controls */}
        <div className="flex items-center gap-1.5 shrink-0 self-start sm:self-center">
          <button
            type="button"
            onClick={() => handleScroll('left')}
            className="p-1.5 sm:p-2 rounded-full border border-[#171613]/10 hover:bg-[#171613]/5 text-[#171613] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E] focus-visible:ring-offset-2"
            aria-label="Scroll media left"
          >
            <ChevronLeft size={15} />
          </button>
          <button
            type="button"
            onClick={() => handleScroll('right')}
            className="p-1.5 sm:p-2 rounded-full border border-[#171613]/10 hover:bg-[#171613]/5 text-[#171613] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E] focus-visible:ring-offset-2"
            aria-label="Scroll media right"
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>

      {/* Horizontal Scroll Tray (Play Store style snap-x) */}
      <div
        ref={scrollContainerRef}
        className="flex items-stretch gap-3 sm:gap-4 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scroll-smooth focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E] rounded-2xl -mx-4 px-4 sm:mx-0 sm:px-0"
        tabIndex={0}
        role="region"
        aria-label="Scrollable preview media cards"
      >
        {NYMBO_MEDIA_ITEMS.map((item) => {
          if (item.type === 'concept-art' && item.imageSrc) {
            return (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="group relative shrink-0 w-[210px] sm:w-[260px] md:w-[280px] aspect-[9/16] rounded-2xl overflow-hidden border border-[#171613]/15 bg-[#171613] shadow-md hover:shadow-xl hover:border-[#4A2E4F]/50 transition-all duration-300 snap-start cursor-pointer flex flex-col justify-between"
              >
                {/* Image Layer */}
                <Image
                  src={item.imageSrc}
                  alt={item.altText || item.title}
                  fill
                  sizes="(max-width: 640px) 210px, 280px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105 pointer-events-none"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/40 pointer-events-none" />

                {/* Top Badge */}
                <div className="relative z-10 p-2.5 sm:p-3 flex items-center justify-between">
                  <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#3C5B4E]/90 text-[#F7F3E8] font-bold backdrop-blur-sm border border-white/20">
                    {item.badge}
                  </span>

                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-black/50 text-white/80 group-hover:text-white flex items-center justify-center transition-colors">
                    <Maximize2 size={11} />
                  </div>
                </div>

                {/* Bottom Caption */}
                <div className="relative z-10 p-3 sm:p-3.5">
                  <h3 className="text-xs sm:text-sm font-bold text-white leading-tight mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[10px] sm:text-[11px] text-white/75 font-mono leading-snug">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          }

          // Polished Empty/Future-Media State Card
          return (
            <div
              key={item.id}
              className="relative shrink-0 w-[210px] sm:w-[260px] md:w-[280px] aspect-[9/16] rounded-2xl border-2 border-dashed border-[#171613]/20 bg-white/50 p-4 sm:p-5 flex flex-col justify-between snap-start"
            >
              {/* Top Badge */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#171613]/5 text-[#171613]/80 font-bold border border-[#171613]/10">
                  {item.badge}
                </span>
                <Clock size={14} className="text-[#B5654A]" />
              </div>

              {/* Center Informational State */}
              <div className="text-center px-2 py-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#171613]/5 border border-[#171613]/10 text-[#171613]/60 flex items-center justify-center mx-auto mb-3 shadow-sm">
                  <Clock size={20} className="text-[#B5654A]" />
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-[#171613] mb-1">
                  {item.title}
                </h3>
                <p className="text-[11px] text-[#171613]/70 font-mono leading-relaxed">
                  {item.subtitle}
                </p>
              </div>

              {/* Bottom Release Note */}
              <div className="p-2.5 rounded-xl bg-white/70 border border-[#171613]/10 text-[10px] font-mono text-[#171613]/70 text-center leading-tight">
                {item.notes}
              </div>
            </div>
          );
        })}
      </div>

      {/* Accessible Lightbox Modal for Concept Artwork */}
      {selectedItem && selectedItem.imageSrc && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-sm sm:max-w-md w-full max-h-[92vh] flex flex-col items-center bg-[#F7F3E8] border border-[#171613]/15 rounded-3xl p-4 sm:p-5 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between w-full mb-3 px-1">
              <span className="text-xs font-mono uppercase tracking-wider text-[#B5654A] font-bold">
                {selectedItem.badge}
              </span>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="p-1.5 rounded-lg text-[#171613]/70 hover:text-[#171613] hover:bg-[#171613]/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3C5B4E]"
                aria-label="Close preview"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden shadow-inner border border-[#171613]/10 bg-black/10">
              <Image
                src={selectedItem.imageSrc}
                alt={selectedItem.altText || selectedItem.title}
                fill
                sizes="(max-width: 640px) 90vw, 480px"
                className="object-cover object-top"
                priority
              />
            </div>

            <div className="mt-3 text-center w-full px-2">
              <p className="text-xs font-bold text-[#171613]">
                {selectedItem.title}
              </p>
              {selectedItem.notes && (
                <p className="text-[11px] text-[#171613]/70 font-mono mt-1">
                  {selectedItem.notes}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
