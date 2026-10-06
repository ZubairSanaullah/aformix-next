'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TRENDING_TOPICS } from '@/constants/blogData';
import Divider from '@/components/Divider';

interface TrendingTopicsProps {
  onTopicClick: (topic: string) => void;
}

const TOPIC_ICONS = [
  '🤖',
  '🛠️',
  '💡',
  '📱',
  '🔍',
  '📈',
  '🚀',
  '🔐',
  '⚙️',
  '💻',
];

export default function TrendingTopics({ onTopicClick }: TrendingTopicsProps) {
  const topicsWithMetrics = TRENDING_TOPICS.map((topic, index) => ({
    topic,
    icon: TOPIC_ICONS[index % TOPIC_ICONS.length],
  }));

  return (
    <section className="reveal section-padding relative w-full overflow-hidden" aria-labelledby="trending-topics-heading">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header Matching Homepage */}
        <div className="section-header-reveal flex flex-col items-center mb-16 text-center">
          <span className="text-primary font-black tracking-[0.35em] uppercase mb-4 inline-block text-xs sm:text-sm">
            Focus Areas
          </span>
          <h2 className="heading-2 mb-6" id="trending-topics-heading">
            Trending Topics
          </h2>
          <p className="text-[var(--color-text-muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
            Explore focused articles across SaaS engineering, software systems, modern web architectures, and cloud infrastructure.
          </p>
        </div>

        {/* Featured Topics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {topicsWithMetrics.map((item) => (
            <button
              type="button"
              key={item.topic}
              onClick={() => onTopicClick(item.topic)}
              className="group p-5 sm:p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm hover:shadow-xl hover:border-[#009FA8] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between text-left cursor-pointer"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[var(--color-surface-elevated)] flex items-center justify-center text-2xl mb-4 group-hover:bg-[#009FA8]/15 group-hover:scale-105 transition-all">
                  <span aria-hidden="true">{item.icon}</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[var(--color-text)] group-hover:text-primary transition-colors">
                  {item.topic}
                </h3>
              </div>

              <div className="flex items-center justify-between text-xs text-[var(--color-text-muted)] mt-4 pt-3 border-t border-[var(--color-border)] w-full">
                <span className="font-mono text-[11px]">View articles</span>
                <ArrowUpRight
                  size={14}
                  className="text-[#009FA8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </div>
            </button>
          ))}
        </div>

        {/* All Topics Cloud */}
        <div className="mt-16 pt-12 border-t border-[var(--color-border)] text-center">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-6">
            All Key Topics
          </h3>
          <div className="flex flex-wrap gap-2.5 justify-center max-w-4xl mx-auto">
            {TRENDING_TOPICS.map((topic) => (
              <button
                type="button"
                key={topic}
                onClick={() => onTopicClick(topic)}
                className="px-4 py-2 rounded-full font-mono text-xs font-medium border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)] hover:border-[#009FA8] hover:text-[#009FA8] hover:-translate-y-0.5 transition-all shadow-sm cursor-pointer"
              >
                #{topic}
              </button>
            ))}
          </div>
        </div>
      </div>
      <Divider />
    </section>
  );
}