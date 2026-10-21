'use client';

import React from 'react';
import { Star, MessageSquare, Download, Shield, Smartphone } from 'lucide-react';
import { NYMBO_HONEST_STATS } from '@/constants/nymboListingData';
import { useProductReviews } from './useProductReviews';

export default function PlayStoreStatsBar() {
  const { data } = useProductReviews('nymbo');

  const totalReviews = data?.totalReviews ?? 0;
  const ratingValue =
    totalReviews > 0 && data?.averageRating != null
      ? `${data.averageRating.toFixed(1)} ★`
      : NYMBO_HONEST_STATS.ratingDisplay;
  const ratingLabel = totalReviews > 0 ? 'Community Rating' : 'Not yet rated';
  const ratingSubtext =
    totalReviews > 0
      ? `Based on ${totalReviews} review${totalReviews === 1 ? '' : 's'}`
      : NYMBO_HONEST_STATS.ratingSubtext;

  const reviewCountValue =
    totalReviews > 0 ? `${totalReviews}` : NYMBO_HONEST_STATS.reviewCountDisplay;
  const reviewSubtext =
    totalReviews > 0
      ? `${totalReviews} public review${totalReviews === 1 ? '' : 's'}`
      : NYMBO_HONEST_STATS.reviewSubtext;

  const stats = [
    {
      id: 'stat-rating',
      icon: Star,
      value: ratingValue,
      label: ratingLabel,
      subtext: ratingSubtext,
    },
    {
      id: 'stat-reviews',
      icon: MessageSquare,
      value: reviewCountValue,
      label: 'Reviews',
      subtext: reviewSubtext,
    },
    {
      id: 'stat-downloads',
      icon: Download,
      value: NYMBO_HONEST_STATS.downloadsDisplay,
      label: 'Public Release',
      subtext: NYMBO_HONEST_STATS.downloadsSubtext,
    },
    {
      id: 'stat-content-rating',
      icon: Shield,
      value: NYMBO_HONEST_STATS.contentRatingDisplay,
      label: 'Content Rating',
      subtext: NYMBO_HONEST_STATS.contentRatingSubtext,
    },
    {
      id: 'stat-compatibility',
      icon: Smartphone,
      value: NYMBO_HONEST_STATS.compatibilityDisplay,
      label: 'Compatibility',
      subtext: NYMBO_HONEST_STATS.compatibilitySubtext,
    },
  ];

  return (
    <section
      className="w-full py-4 border-y border-[#171613]/10 dark:border-[#F7F3E8]/10 my-6"
      aria-label="App release statistics and requirements"
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[#171613]/10 dark:divide-[#F7F3E8]/10">
        {stats.map((stat, idx) => {
          const IconComp = stat.icon;
          return (
            <div
              key={stat.id}
              className={`flex flex-col items-center text-center ${idx > 0 ? 'pt-3 sm:pt-0 sm:pl-4' : ''}`}
            >
              <div className="flex items-center gap-1.5 font-black text-lg sm:text-xl text-[#171613] dark:text-[#F7F3E8] tracking-tight">
                <IconComp size={16} className="text-[#B5654A] shrink-0" aria-hidden="true" />
                <span>{stat.value}</span>
              </div>
              <span className="text-xs font-bold text-[#171613]/85 dark:text-[#F7F3E8]/85 mt-0.5">
                {stat.label}
              </span>
              <span className="text-[11px] font-mono text-[#171613]/60 dark:text-[#F7F3E8]/60 mt-0.5">
                {stat.subtext}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
