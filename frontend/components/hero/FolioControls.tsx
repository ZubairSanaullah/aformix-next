'use client';

import React from 'react';
import { Pause, Play } from 'lucide-react';
import styles from './folio-hero.module.css';

interface FolioControlsProps {
  isPlaying: boolean;
  onToggle: () => void;
  currentKeyframe?: string;
}

export const FolioControls: React.FC<FolioControlsProps> = ({
  isPlaying,
  onToggle,
  currentKeyframe = 'KF01',
}) => {
  return (
    <div className={styles.controlsBar}>
      <div className={styles.controlsLeft}>
        <span className={styles.controlIndicator}>
          <span className={styles.indicatorDot} aria-hidden="true" />
          <span>FIG.03</span>
        </span>
        {/* Screen-reader only keyframe announcement: No visible KFxx in public artwork */}
        <span
          className="sr-only"
          aria-live="polite"
          aria-atomic="true"
          data-keyframe={currentKeyframe}
        >
          {currentKeyframe}
        </span>
      </div>

      <button
        type="button"
        onClick={onToggle}
        className={`${styles.pauseBtn} ${!isPlaying ? styles.pauseBtnActive : ''}`}
        aria-label={isPlaying ? 'Pause hero animation' : 'Resume hero animation'}
        aria-pressed={!isPlaying}
      >
        {isPlaying ? (
          <>
            <Pause size={12} strokeWidth={2.5} aria-hidden="true" />
            <span>Pause</span>
          </>
        ) : (
          <>
            <Play size={12} strokeWidth={2.5} aria-hidden="true" />
            <span>Resume</span>
          </>
        )}
      </button>
    </div>
  );
};

export default FolioControls;
