'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  Users,
  Calendar,
  ChevronDown,
  ChevronUp,
  Tag,
  Sparkles,
} from 'lucide-react';
import { NYMBO_VERIFIED_FEATURES } from '@/constants/nymboListingData';

export default function PlayStoreAboutApp() {
  const [isExpanded, setIsExpanded] = useState(false);

  const getFeatureIcon = (iconName: string) => {
    switch (iconName) {
      case 'CheckCircle2':
        return <CheckCircle2 size={18} className="text-[#3C5B4E] dark:text-[#9EC4AF]" />;
      case 'Users':
        return <Users size={18} className="text-[#4A2E4F] dark:text-[#E8BDDF]" />;
      case 'Calendar':
        return <Calendar size={18} className="text-[#B5654A] dark:text-[#E09A85]" />;
      default:
        return <Sparkles size={18} className="text-[#B5654A]" />;
    }
  };

  return (
    <section className="w-full my-8" aria-labelledby="about-app-heading">
      <div className="flex items-center justify-between mb-4">
        <h2
          id="about-app-heading"
          className="text-lg sm:text-xl font-bold text-[#171613] dark:text-[#F7F3E8] tracking-tight"
        >
          About this app
        </h2>
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#4A2E4F] dark:text-[#E8BDDF] hover:underline cursor-pointer"
          aria-expanded={isExpanded}
          aria-controls="about-app-content"
        >
          <span>{isExpanded ? 'Show less' : 'Read more'}</span>
          {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>

      {/* Main Narrative */}
      <div id="about-app-content" className="space-y-4 text-sm sm:text-base text-[#171613]/80 dark:text-[#F7F3E8]/80 leading-relaxed font-sans">
        <p>
          Running a household requires managing dozens of recurring obligations — from utility cycles and insurance renewals to maintenance schedules and family routines. When these commitments live scattered across personal reminder apps, paper receipts, or cluttered family group chats, obligations inevitably slip through the cracks.
        </p>

        <p>
          <strong className="text-[#171613] dark:text-[#F7F3E8] font-bold">NYMBO</strong> is engineered to serve as a calm, dedicated home for your household&apos;s recurring commitments. Instead of treating family logistics like an endless corporate task board, NYMBO provides clear, shared domestic visibility so everyone in the home knows what is coming up, what has been taken care of, and who is responsible.
        </p>

        {/* Collapsible Expanded Narrative */}
        {isExpanded && (
          <div className="space-y-4 pt-2 border-t border-[#171613]/10 dark:border-[#F7F3E8]/10 text-sm">
            <h3 className="font-bold text-[#171613] dark:text-[#F7F3E8] text-base">
              Engineered for Domestic Peace of Mind
            </h3>
            <p>
              Unlike generic productivity apps that introduce notification anxiety, NYMBO is designed around calm domestic rhythms. Recurring commitments are organized by horizon — giving your household timely visibility without constant buzzing.
            </p>
            <p className="text-xs text-[#171613]/60 dark:text-[#F7F3E8]/60 font-mono">
              Note: NYMBO is currently in private pre-release development. The features below represent our verified product architecture planned for the upcoming Android release.
            </p>
          </div>
        )}
      </div>

      {/* Planned Feature Architecture Grid */}
      <div className="mt-6">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="text-xs font-mono uppercase tracking-widest text-[#B5654A] dark:text-[#E09A85] font-bold">
            Core Feature Architecture
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#4A2E4F]/10 dark:bg-[#4A2E4F]/25 text-[#4A2E4F] dark:text-[#E8BDDF] border border-[#4A2E4F]/30 font-bold">
            Planned for Android
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
          {NYMBO_VERIFIED_FEATURES.map((feature) => (
            <div
              key={feature.id}
              className="p-4 sm:p-5 rounded-2xl border border-[#171613]/10 dark:border-[#F7F3E8]/12 bg-white/60 dark:bg-[#1A181F]/70 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="p-2 rounded-xl bg-[#171613]/5 dark:bg-white/10 shrink-0">
                    {getFeatureIcon(feature.iconName)}
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#3C5B4E]/10 dark:bg-[#3C5B4E]/25 text-[#3C5B4E] dark:text-[#9EC4AF] border border-[#3C5B4E]/30 font-bold uppercase">
                    {feature.statusLabel}
                  </span>
                </div>
                <h3 className="font-bold text-[#171613] dark:text-[#F7F3E8] text-sm sm:text-base mb-2">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#171613]/70 dark:text-[#F7F3E8]/70 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#171613]/10 dark:border-[#F7F3E8]/10 flex flex-wrap items-center justify-between gap-1 text-[11px] font-mono text-[#171613]/50 dark:text-[#F7F3E8]/50">
                <span>Status: In Development</span>
                <span>Initial Release Planned</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Category Tags */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="text-xs font-mono text-[#171613]/60 dark:text-[#F7F3E8]/60 flex items-center gap-1 mr-1">
          <Tag size={12} />
          <span>Tags:</span>
        </span>
        {['House & Home', 'Family Organizer', 'Recurring Bills', 'Routines', 'Calendar Coordination', 'Android App'].map((tag) => (
          <span
            key={tag}
            className="text-xs font-mono px-3 py-1 rounded-full bg-[#171613]/5 dark:bg-white/5 border border-[#171613]/10 dark:border-white/10 text-[#171613]/80 dark:text-[#F7F3E8]/80"
          >
            {tag}
          </span>
        ))}
      </div>
    </section>
  );
}
