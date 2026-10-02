'use client';

import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import AnalyticsLink from '@/components/analytics/AnalyticsLink';
import FolioScene from './hero/FolioScene';
import FolioControls from './hero/FolioControls';
import useFolioTimeline from './hero/useFolioTimeline';
import styles from './hero/folio-hero.module.css';

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const { isPlaying, currentKeyframe, isReducedMotion, togglePlay } = useFolioTimeline({
    svgRef,
    containerRef: heroRef,
  });

  return (
    <section
      ref={heroRef}
      id="hero"
      className={styles.heroSection}
      aria-label="Hero section"
    >
      {/* Light page architectural grid */}
      <div className={styles.pageGrid} aria-hidden="true" />

      {/* Main Container */}
      <div className={styles.heroContainer}>
        <div className={styles.heroGrid}>

          {/* LEFT COLUMN: EDITORIAL COPY & CTAS */}
          <div className={styles.heroLeft}>
            {/* Restored Approved Headline Exactly */}
            <h1 className={styles.headline}>
              We build software products, systems, and IP.
            </h1>

            {/* Restored Approved Supporting Copy Exactly */}
            <p className={styles.description}>
              Aformix builds its own software products and takes on selected engineering engagements: Build, Rebuild, and Scale.
            </p>

            {/* Restored Approved CTAs with Exact Analytics Tracking */}
            <div className={styles.ctaGroup}>
              <AnalyticsLink
                href="/#pricing"
                className={styles.ctaPrimary}
                eventName="cta_click"
                eventParams={{
                  button: 'hero_ways_to_work',
                  location: 'homepage',
                }}
                trackCta
                ctaName="hero_ways_to_work"
                ctaLocation="hero"
              >
                <span>See ways to work</span>
                <ArrowRight size={16} className={styles.ctaArrow} />
              </AnalyticsLink>

              <AnalyticsLink
                href="/products"
                className={styles.ctaSecondary}
                eventName="cta_click"
                eventParams={{
                  button: 'hero_see_products',
                  location: 'homepage',
                }}
                trackCta
                ctaName="hero_see_products"
                ctaLocation="hero"
              >
                <span>See our products</span>
              </AnalyticsLink>
            </div>
          </div>

          {/* RIGHT COLUMN: HARD-EDGED NAVY FOLIO STAGE */}
          <div className={styles.heroRight}>
            <div className={styles.stagePlate}>
              <FolioScene svgRef={svgRef} isReducedMotion={isReducedMotion} />
              <FolioControls
                isPlaying={isPlaying}
                onToggle={togglePlay}
                currentKeyframe={currentKeyframe}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
