'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Smartphone,
  Video,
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
            className="text-base sm:text-lg md:text-xl font-bold text-[#171613] dark:text-[#F7F3E8] tracking-tight"
          >
            Media & Previews
          </h2>
          <p className="text-[11px] sm:text-xs text-[#171613]/60 dark:text-[#F7F3E8]/60 mt-0.5 leading-relaxed">
            Official artwork concept. Actual Android screen captures and video will be published upon signed build verification.
          </p>
        </div>

        {/* Carousel Arrow Controls */}
        <div className="flex items-center gap-1.5 shrink-0 self-start sm:self-center">
          <button
            type="button"
            onClick={() => handleScroll('left')}
            className="p-1.5 sm:p-2 rounded-full border border-[#171613]/10 dark:border-[#F7F3E8]/15 hover:bg-[#171613]/5 dark:hover:bg-white/10 text-[#171613] dark:text-[#F7F3E8] transition-colors cursor-pointer"
            aria-label="Scroll media left"
          >
            <ChevronLeft size={15} />
          </button>
          <button
            type="button"
            onClick={() => handleScroll('right')}
            className="p-1.5 sm:p-2 rounded-full border border-[#171613]/10 dark:border-[#F7F3E8]/15 hover:bg-[#171613]/5 dark:hover:bg-white/10 text-[#171613] dark:text-[#F7F3E8] transition-colors cursor-pointer"
            aria-label="Scroll media right"
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>

      {/* Horizontal Scroll Tray (Play Store style snap-x) */}
      <div
        ref={scrollContainerRef}
        className="flex items-stretch gap-3 sm:gap-4 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scroll-smooth focus:outline-none focus:ring-1 focus:ring-[#B5654A] rounded-2xl scrollbar-thin scrollbar-thumb-white/20"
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
                className="group relative shrink-0 w-[210px] sm:w-[260px] md:w-[280px] aspect-[9/16] rounded-2xl overflow-hidden border border-[#171613]/15 dark:border-[#F7F3E8]/15 bg-[#17151D] shadow-md hover:shadow-2xl hover:border-[#4A2E4F]/50 transition-all duration-300 snap-start cursor-pointer flex flex-col justify-between"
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
                  <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#3C5B4E]/80 text-[#F7F3E8] font-bold backdrop-blur-sm border border-white/20">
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
              className="relative shrink-0 w-[210px] sm:w-[260px] md:w-[280px] aspect-[9/16] rounded-2xl border-2 border-dashed border-[#171613]/20 dark:border-white/20 bg-gradient-to-b from-white/40 to-white/10 dark:from-white/[0.04] dark:to-transparent p-4 sm:p-5 flex flex-col justify-between snap-start"
            >
              {/* Top Badge */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#171613]/10 dark:bg-white/10 text-[#171613]/80 dark:text-[#F7F3E8]/80 font-bold border border-[#171613]/15 dark:border-white/15">
                  {item.badge}
                </span>
                <Clock size={14} className="text-[#B5654A]" />
              </div>

              {/* Center Icon & Notice */}
              <div className="flex flex-col items-center text-center my-auto py-4">
                <div className="w-14 h-14 rounded-2xl bg-[#4A2E4F]/10 dark:bg-[#4A2E4F]/25 text-[#4A2E4F] dark:text-[#E8BDDF] flex items-center justify-center mb-3">
                  {item.placeholderIcon === 'video' ? (
                    <Video size={24} />
                  ) : (
                    <Smartphone size={24} />
                  )}
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-[#171613] dark:text-[#F7F3E8] mb-1">
                  {item.title}
                </h3>
                <p className="text-[11px] text-[#171613]/60 dark:text-[#F7F3E8]/60 font-mono leading-snug max-w-[200px]">
                  {item.notes}
                </p>
              </div>

              {/* Bottom Footer Note */}
              <div className="pt-3 border-t border-[#171613]/10 dark:border-white/10 text-center">
                <span className="text-[10px] font-mono uppercase text-[#3C5B4E] dark:text-[#9EC4AF] font-bold">
                  {item.subtitle}
                </span>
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-sm sm:max-w-md w-full max-h-[92vh] flex flex-col items-center bg-[#17141B] border border-white/20 rounded-3xl p-4 sm:p-5 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between w-full mb-3 px-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#B5654A] font-bold">
                  {selectedItem.badge}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close preview"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden shadow-inner border border-white/10 bg-black/40">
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
              <p className="text-xs font-bold text-white">
                {selectedItem.title}
              </p>
              {selectedItem.notes && (
                <p className="text-[11px] text-white/60 font-mono mt-1">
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
