'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';

interface UseFolioTimelineOptions {
  svgRef: React.RefObject<SVGSVGElement | null>;
  containerRef: React.RefObject<HTMLElement | null>;
}

// Seated card position: socket cavity spans world x 356-432 (centre 394), card is 48 wide -> x = 370.
// Key tab (svg x=4) + translate 22 => world 396..410, right edge aligned with socket notch (392..410).
const CARD_SEATED_X = 370;
const KEY_TAB_CORRECT_X = 22;

// Waiting card + dashed outline start here (moved 125 -> 140 so Orbit's resting hand stays clear of it).
const CARD_START_X = 140;
// Orbit rig x positions (rig is scale 0.92; pull tab sits at world x 46..80).
const ORBIT_START_X = 72; // KF01 rest / loop reset: head and hands clear of the pull tab
const ORBIT_TAB_X = 62; // KF02-KF04 at the tab: fingertips ~14 units inside the paper edge, head clear of the tab
const ORBIT_PICKUP_X = CARD_START_X - 30; // KF05 pick-up (same offset to the card as before)

// Static connection trace path lengths derived from FolioScene.tsx SVG path data:
// #trace1: M 370 265 H 154 V 174 -> (370 - 154) + (265 - 174) = 216 + 91 = 307
// #trace2: M 370 265 H 280 V 182 -> (370 - 280) + (265 - 182) = 90 + 83 = 173
// NOTE: These constants must be updated if the corresponding SVG path geometry in FolioScene.tsx changes.
const TRACE_1_LENGTH = 307;
const TRACE_2_LENGTH = 173;

// QA hooks (?kf=KFxx, window.__folioTimeline, window.__seekKeyframe) are dev-only.
// To enable them on a preview/production build, set NEXT_PUBLIC_FOLIO_QA=1 at build time.
const QA_HOOKS_ENABLED =
  process.env.NODE_ENV !== 'production' || process.env.NEXT_PUBLIC_FOLIO_QA === '1';

export const useFolioTimeline = ({ svgRef, containerRef }: UseFolioTimelineOptions) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentKeyframe, setCurrentKeyframe] = useState<string>('KF01');
  const [isReducedMotion, setIsReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const masterTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const isPausedManuallyRef = useRef<boolean>(false);
  const isInViewRef = useRef<boolean>(true);

  // Subscribe to reduced motion changes
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handleChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Construct and control the master GSAP timeline
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || isReducedMotion) {
      // Reduced motion: Ensure scene is resolved to static KF09 state immediately.
      // Panels use y: 0 so the static frame matches the risen panels at the end of the animation.
      if (svg) {
        gsap.set('#browserPanel', { x: 52, y: 0, scaleY: 1, opacity: 1 });
        gsap.set('#phonePanel', { x: 246, y: 0, scaleY: 1, opacity: 1 });
        gsap.set('#linkageStrip', { scaleX: 1, opacity: 1 });
        gsap.set('#componentCard', { x: CARD_SEATED_X, y: 255, scaleX: 1, rotation: 0, opacity: 1 });
        gsap.set('#cardKeyTab', { x: KEY_TAB_CORRECT_X });
        gsap.set('#cardWaitOutline', { opacity: 0 });
        gsap.set('#trace1', { opacity: 1, strokeDashoffset: 0 });
        gsap.set('#trace2', { opacity: 1, strokeDashoffset: 0 });
        gsap.set('#failedTraceGroup', { opacity: 0 });
        gsap.set('#gapBracketGroup', { opacity: 0 });
        gsap.set('#statusChipBg', { fill: '#009FA8' });
        gsap.set('#statusTextBuild', { opacity: 0 });
        gsap.set('#statusTextTest', { opacity: 0 });
        gsap.set('#statusTextPass', { opacity: 1 });
        gsap.set('#revText03', { opacity: 0 });
        gsap.set('#revText04', { opacity: 1 });
        // Orbit grounded at resting position (x=195) observing from clear floor fully on paper
        gsap.set('#orbitRig', { x: 195, y: 186, scale: 0.92 });
        gsap.set('#orbitHeadGroup', { transformOrigin: '50px 62px', rotation: 8, x: 0, y: 0 });
        gsap.set('#orbitArmGroupL', { transformOrigin: '0 0', rotation: 0 });
        gsap.set('#orbitArmGroupR', { transformOrigin: '0 0', rotation: 0 });
        gsap.set('#orbitLegGroupL', { transformOrigin: '41px 91px', rotation: 0 });
        gsap.set('#orbitLegGroupR', { transformOrigin: '59px 91px', rotation: 0 });
        gsap.set('#visorSmileNeutral', { opacity: 0 });
        gsap.set('#visorSmileSuccess', { opacity: 1 });
        gsap.set('#folioCameraStage', { scale: 0.96, transformOrigin: '260px 185px' });
      }
      setIsPlaying(false);
      setCurrentKeyframe('KF09');
      return;
    }

    const isMobile = window.innerWidth < 768;
    const timeScale = isMobile ? 1.33 : 1.0; // ~9s mobile vs ~12s desktop

    // Setup initial DOM element states
    gsap.set('#browserPanel', {
      transformOrigin: '70px 110px',
      scaleY: 0.08,
      y: 18,
      opacity: 0.35,
    });
    gsap.set('#browserContent', { opacity: 0 });

    gsap.set('#phonePanel', {
      transformOrigin: '38px 132px',
      scaleY: 0.08,
      y: 14,
      opacity: 0.35,
    });
    gsap.set('#phoneContent', { opacity: 0 });

    gsap.set('#linkageStrip', {
      transformOrigin: '0px 3px',
      scaleX: 0,
      opacity: 0,
    });

    gsap.set('#pullTabGroup', { x: 0 });
    gsap.set('#componentCard', {
      transformOrigin: '24px 11px',
      x: CARD_START_X,
      y: 256,
      scaleX: 1,
      rotation: 0,
      opacity: 0,
    });
    gsap.set('#cardKeyTab', { x: 4 }); // starts reversed on top-left of card
    gsap.set('#cardWaitOutline', { opacity: 0.75 });
    gsap.set('#cardEdgeSpine', { opacity: 0 });

    // Traces setup — static lengths avoid forced layout reflow (getTotalLength)
    const len1 = TRACE_1_LENGTH;
    const len2 = TRACE_2_LENGTH;

    gsap.set('#trace1', {
      strokeDasharray: len1,
      strokeDashoffset: len1,
      opacity: 0,
    });
    gsap.set('#trace2', {
      strokeDasharray: len2,
      strokeDashoffset: len2,
      opacity: 0,
    });
    gsap.set('#failedTraceGroup', { opacity: 0 });
    gsap.set('#gapBracketGroup', { opacity: 0 });

    // Orbit Rig initial position and posture
    gsap.set('#orbitRig', { x: ORBIT_START_X, y: 186, scale: 0.92 });
    gsap.set('#orbitHeadGroup', { transformOrigin: '50px 62px', rotation: 0, x: 0, y: 0 });
    gsap.set('#orbitArmGroupL', { transformOrigin: '0 0', rotation: 0 });
    gsap.set('#orbitArmGroupR', { transformOrigin: '0 0', rotation: 0 });
    gsap.set('#orbitLegGroupL', { transformOrigin: '41px 91px', rotation: 0 });
    gsap.set('#orbitLegGroupR', { transformOrigin: '59px 91px', rotation: 0 });

    gsap.set('#visorSmileNeutral', { opacity: 1 });
    gsap.set('#visorBlink', { opacity: 0 });
    gsap.set('#visorSmilePuzzled', { opacity: 0 });
    gsap.set('#visorSmileSuccess', { opacity: 0 });

    gsap.set('#statusChipBg', { fill: 'none' });
    gsap.set('#statusTextBuild', { opacity: 1 });
    gsap.set('#statusTextTest', { opacity: 0 });
    gsap.set('#statusTextPass', { opacity: 0 });
    gsap.set('#revText03', { opacity: 1 });
    gsap.set('#revText04', { opacity: 0 });

    gsap.set('#folioCameraStage', {
      transformOrigin: '260px 185px',
      scale: 1,
    });

    // Create Master Timeline
    const tl = gsap.timeline({
      repeat: -1,
      defaults: { ease: 'power2.inOut' },
    });

    masterTimelineRef.current = tl;
    tl.timeScale(timeScale);

    // NOTE: state changes that must survive tl.seek() (QA hook, scrubbing) use tl.set(),
    // never tl.call(): seek() suppresses callbacks, so a callback-driven state is skipped
    // and a seeked frame (e.g. ?kf=KF09) shows the wrong state (key tab beside the notch).

    // ──────────────────────────────────────────────────────────
    // KF01: 0 – 1.0s — QUIET INITIAL STATE
    // ──────────────────────────────────────────────────────────
    tl.addLabel('kf01', 0);
    tl.call(() => setCurrentKeyframe('KF01'), [], 0.05);
    tl.set('#componentCard', { opacity: 0 }, 0);
    tl.set('#cardWaitOutline', { opacity: 0.75 }, 0);

    // Subtle blink
    tl.set('#visorSmileNeutral', { opacity: 0 }, 0.55);
    tl.set('#visorBlink', { opacity: 1 }, 0.55);
    tl.set('#visorSmileNeutral', { opacity: 1 }, 0.7);
    tl.set('#visorBlink', { opacity: 0 }, 0.7);

    // ──────────────────────────────────────────────────────────
    // KF02: 1.0 – 2.0s — ORBIT APPROACHES PULL TAB AT LEFT
    // ──────────────────────────────────────────────────────────
    tl.to('#orbitHeadGroup', { rotation: -8, duration: 0.35 }, 1.0);
    // Body glides toward the tab. x = 62 keeps the reaching fingertips well inside the paper
    // edge (was 48: fingertips crossed it) while the head stays clear of the tab.
    tl.to('#orbitRig', { x: ORBIT_TAB_X, duration: 0.85, ease: 'power2.out' }, 1.05);
    tl.to('#orbitLegGroupL', { rotation: 10, duration: 0.2, yoyo: true, repeat: 3 }, 1.05);
    tl.to('#orbitLegGroupR', { rotation: -10, duration: 0.2, yoyo: true, repeat: 3 }, 1.05);
    tl.set(['#orbitLegGroupL', '#orbitLegGroupR'], { rotation: 0 }, 1.9);

    tl.addLabel('kf02', 1.6);
    tl.call(() => setCurrentKeyframe('KF02'), [], 1.6);

    // ──────────────────────────────────────────────────────────
    // KF03: 2.0 – 3.2s — GRIP PULL TAB & BROWSER RISE
    // ──────────────────────────────────────────────────────────
    tl.to('#orbitArmGroupL', { rotation: 88, duration: 0.35, ease: 'power2.out' }, 2.0);
    tl.to('#orbitArmGroupR', { rotation: 12, duration: 0.35, ease: 'power2.out' }, 2.0);

    // Short physical pull: tab rests on the slit (x 46..80) and moves 4 units, staying on the paper
    tl.to('#pullTabGroup', { x: -4, duration: 0.4, ease: 'power1.in' }, 2.35);
    tl.to('#orbitArmGroupL', { rotation: 91, duration: 0.4, ease: 'power1.in' }, 2.35);
    tl.to('#orbitArmGroupR', { rotation: 15, duration: 0.4, ease: 'power1.in' }, 2.35);

    // Browser panel springs upright out of die-cut void
    tl.to('#browserPanel', {
      scaleY: 1.06,
      y: 0,
      opacity: 1,
      duration: 0.5,
      ease: 'power3.in',
    }, 2.45);
    tl.to('#browserPanel', {
      scaleY: 1,
      duration: 0.32,
      ease: 'back.out(2)',
    }, 2.95);

    tl.to('#browserContent', { opacity: 1, duration: 0.3, ease: 'power1.out' }, 2.9);

    tl.addLabel('kf03', 2.95);
    tl.call(() => setCurrentKeyframe('KF03'), [], 2.95);

    // ──────────────────────────────────────────────────────────
    // KF04: 3.2 – 4.3s — LINKAGE SLIDES, PHONE RISES
    // ──────────────────────────────────────────────────────────
    tl.to('#orbitArmGroupL', { rotation: 0, duration: 0.3 }, 3.2);
    tl.to('#orbitArmGroupR', { rotation: 0, duration: 0.3 }, 3.2);
    tl.to('#pullTabGroup', { x: 0, duration: 0.3 }, 3.2);
    tl.to('#orbitHeadGroup', { rotation: 8, duration: 0.4 }, 3.2);

    tl.to('#linkageStrip', {
      scaleX: 1,
      opacity: 1,
      duration: 0.4,
      ease: 'power2.out',
    }, 3.35);

    tl.to('#phonePanel', {
      scaleY: 1.05,
      y: 0,
      opacity: 1,
      duration: 0.48,
      ease: 'power3.in',
    }, 3.55);
    tl.to('#phonePanel', {
      scaleY: 1,
      duration: 0.3,
      ease: 'back.out(2)',
    }, 4.03);

    tl.to('#phoneContent', { opacity: 1, duration: 0.3, ease: 'power1.out' }, 3.95);

    tl.addLabel('kf04', 4.05);
    tl.call(() => setCurrentKeyframe('KF04'), [], 4.05);

    // ──────────────────────────────────────────────────────────
    // KF05: 4.3 – 5.5s — MOVE TO CARD & TWO-HAND CARRY
    // ──────────────────────────────────────────────────────────
    tl.to('#orbitRig', { x: ORBIT_PICKUP_X, duration: 0.45, ease: 'power2.inOut' }, 4.3);
    tl.to('#orbitHeadGroup', { rotation: 10, duration: 0.25 }, 4.3);
    tl.to('#orbitLegGroupL', { rotation: 10, duration: 0.15, yoyo: true, repeat: 2 }, 4.3);
    tl.to('#orbitLegGroupR', { rotation: -10, duration: 0.15, yoyo: true, repeat: 2 }, 4.3);
    tl.set(['#orbitLegGroupL', '#orbitLegGroupR'], { rotation: 0 }, 4.75);

    tl.to('#orbitArmGroupL', { rotation: -18, duration: 0.2 }, 4.75);
    tl.to('#orbitArmGroupR', { rotation: -30, duration: 0.2 }, 4.75);
    tl.to('#componentCard', { opacity: 1, duration: 0.15 }, 4.75);

    tl.to('#componentCard', { y: 242, duration: 0.22, ease: 'power2.out' }, 4.88);
    tl.to('#cardWaitOutline', { opacity: 0.2, duration: 0.2 }, 4.88);

    tl.to('#orbitRig', { x: 215, duration: 0.58, ease: 'power2.inOut' }, 5.05);
    tl.to('#componentCard', { x: 248, duration: 0.58, ease: 'power2.inOut' }, 5.05);
    tl.to('#orbitArmGroupL', { rotation: -18, duration: 0.2 }, 5.05);
    tl.to('#orbitArmGroupR', { rotation: -30, duration: 0.2 }, 5.05);
    tl.to('#orbitLegGroupL', { rotation: 10, duration: 0.14, yoyo: true, repeat: 3 }, 5.05);
    tl.to('#orbitLegGroupR', { rotation: -10, duration: 0.14, yoyo: true, repeat: 3 }, 5.05);
    tl.set(['#orbitLegGroupL', '#orbitLegGroupR'], { rotation: 0 }, 5.65);

    tl.addLabel('kf05', 5.35);
    tl.call(() => setCurrentKeyframe('KF05'), [], 5.35);

    // ──────────────────────────────────────────────────────────
    // KF06: 5.65s – 7.0s — WRONG INSERTION AT SOCKET (TWO HANDS ON CARD)
    // ──────────────────────────────────────────────────────────
    tl.to('#componentCard', {
      x: 270,
      y: 255,
      duration: 0.18,
      ease: 'power3.in',
    }, 5.55);
    tl.to('#orbitRig', {
      x: 236,
      duration: 0.18,
      ease: 'power3.in',
    }, 5.55);
    tl.to('#orbitArmGroupL', { rotation: -16, duration: 0.18 }, 5.55);
    tl.to('#orbitArmGroupR', { rotation: -28, duration: 0.18 }, 5.55);

    tl.to('#componentCard', {
      rotation: -5.5,
      duration: 0.12,
      ease: 'bounce.out',
    }, 5.73);

    tl.to('#orbitRig', {
      x: 234,
      duration: 0.12,
      ease: 'power2.out',
    }, 5.73);
    tl.to('#orbitArmGroupL', { rotation: -14, duration: 0.12 }, 5.73);
    tl.to('#orbitArmGroupR', { rotation: -26, duration: 0.12 }, 5.73);

    tl.set('#failedTraceGroup', { opacity: 1 }, 5.75);
    tl.set('#gapBracketGroup', { opacity: 1 }, 5.75);

    tl.set('#statusTextBuild', { opacity: 0 }, 5.75);
    tl.set('#statusTextTest', { opacity: 1 }, 5.75);

    tl.set('#visorSmileNeutral', { opacity: 0 }, 5.75);
    tl.set('#visorSmilePuzzled', { opacity: 1 }, 5.75);

    tl.to('#orbitHeadGroup', { rotation: -12, duration: 0.2 }, 5.73);

    tl.addLabel('kf06', 5.85);
    tl.call(() => setCurrentKeyframe('KF06'), [], 5.85);

    tl.to({}, { duration: 1.15 }, 5.85);

    // ──────────────────────────────────────────────────────────
    // KF07: 7.0 – 8.3s — INSPECTION & CORRECTION FLIP
    // ──────────────────────────────────────────────────────────
    tl.to('#orbitHeadGroup', { rotation: -12, duration: 0.14 }, 7.0);
    tl.to('#orbitHeadGroup', { rotation: 6, duration: 0.14 }, 7.14);
    tl.to('#orbitHeadGroup', { rotation: -10, duration: 0.14 }, 7.28);

    tl.to(['#gapBracketGroup', '#failedTraceGroup'], { opacity: 0, duration: 0.15 }, 7.35);

    tl.to('#componentCard', {
      x: 228,
      y: 248,
      rotation: 0,
      duration: 0.22,
      ease: 'power2.out',
    }, 7.35);
    tl.to('#orbitRig', {
      x: 195,
      duration: 0.22,
      ease: 'power2.out',
    }, 7.35);
    tl.to('#orbitArmGroupL', { rotation: -16, duration: 0.2 }, 7.35);
    tl.to('#orbitArmGroupR', { rotation: -28, duration: 0.2 }, 7.35);

    tl.addLabel('kf07-a', 7.58);
    tl.call(() => setCurrentKeyframe('KF07-A'), [], 7.58);
    tl.to({}, { duration: 0.2 }, 7.58);

    tl.to('#componentCard', {
      scaleX: 0.16,
      duration: 0.22,
      ease: 'power2.in',
    }, 7.78);
    tl.to('#cardEdgeSpine', { opacity: 1, duration: 0.15 }, 7.82);

    // KF07-B: card is edge-on at world x ~252. Orbit guides the flip with both hands:
    tl.to('#orbitRig', { x: 205, duration: 0.2, ease: 'power2.out' }, 7.78);
    tl.to('#orbitArmGroupL', { rotation: -42, duration: 0.2 }, 7.78);
    tl.to('#orbitArmGroupR', { rotation: -18, duration: 0.2 }, 7.78);
    tl.to('#orbitHeadGroup', { rotation: 6, duration: 0.2 }, 7.78);

    tl.addLabel('kf07-b', 8.02);
    tl.addLabel('kf07', 8.02);
    tl.call(() => setCurrentKeyframe('KF07-B'), [], 8.02);
    tl.to({}, { duration: 0.18 }, 8.02);

    // During edge-on flip, the key tab relocates to the correct side (tl.set: seek-safe)
    tl.set('#cardKeyTab', { x: KEY_TAB_CORRECT_X }, 8.16);

    tl.to('#componentCard', {
      scaleX: 1,
      duration: 0.22,
      ease: 'power2.out',
    }, 8.22);
    tl.to('#cardEdgeSpine', { opacity: 0, duration: 0.12 }, 8.25);

    // Step back out as the card widens again, then settle both arms
    tl.to('#orbitRig', { x: 195, duration: 0.2, ease: 'power2.out' }, 8.22);
    tl.to('#orbitArmGroupL', { rotation: -16, duration: 0.2 }, 8.28);
    tl.to('#orbitArmGroupR', { rotation: -28, duration: 0.2 }, 8.28);

    // ──────────────────────────────────────────────────────────
    // KF08: 8.45 – 9.4s — SEATING, TRACES, PASS & RELEASE
    // ──────────────────────────────────────────────────────────
    tl.to('#componentCard', {
      x: CARD_SEATED_X,
      y: 255,
      rotation: 0,
      duration: 0.35,
      ease: 'power2.out',
    }, 8.45);
    tl.to('#orbitRig', { x: 312, duration: 0.35, ease: 'power2.out' }, 8.45);
    tl.to('#orbitArmGroupL', { rotation: -16, duration: 0.2 }, 8.45);
    tl.to('#orbitArmGroupR', { rotation: -32, duration: 0.2 }, 8.45);

    tl.to('#socketFrame', { strokeWidth: 3, duration: 0.12, yoyo: true, repeat: 1 }, 8.8);

    tl.to('#orbitRig', { x: 195, duration: 0.4, ease: 'power2.out' }, 8.85);
    tl.to('#orbitArmGroupL', { rotation: 0, duration: 0.3, ease: 'power2.out' }, 8.85);
    tl.to('#orbitArmGroupR', { rotation: 0, duration: 0.3, ease: 'power2.out' }, 8.85);

    tl.set(['#trace1', '#trace2'], { opacity: 1 }, 8.82);
    tl.to('#trace1', { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out' }, 8.82);
    tl.to('#trace2', { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out' }, 8.87);

    tl.to('#browserActiveHighlight', { opacity: 1, duration: 0.25 }, 9.02);
    tl.to('#phoneActiveHighlight', { opacity: 1, duration: 0.25 }, 9.07);

    tl.to('#statusChipBg', { fill: '#009FA8', duration: 0.2 }, 8.97);
    tl.set('#statusTextTest', { opacity: 0 }, 8.97);
    tl.set('#statusTextPass', { opacity: 1 }, 8.97);
    tl.set('#revText03', { opacity: 0 }, 8.97);
    tl.set('#revText04', { opacity: 1 }, 8.97);

    tl.set('#visorSmilePuzzled', { opacity: 0 }, 8.97);
    tl.set('#visorSmileSuccess', { opacity: 1 }, 8.97);

    tl.addLabel('kf08', 9.25);
    tl.call(() => setCurrentKeyframe('KF08'), [], 9.25);
    tl.to({}, { duration: 0.25 }, 9.25);

    // ──────────────────────────────────────────────────────────
    // KF09: 9.5 – 12.0s — FINISHED PRODUCT & ORBIT ON PAPER (x: 195)
    // ──────────────────────────────────────────────────────────
    tl.to('#orbitRig', { x: 195, duration: 0.85, ease: 'power2.out' }, 9.5);
    tl.to('#orbitLegGroupL', { rotation: 10, duration: 0.16, yoyo: true, repeat: 4 }, 9.5);
    tl.to('#orbitLegGroupR', { rotation: -10, duration: 0.16, yoyo: true, repeat: 4 }, 9.5);

    tl.set(['#orbitLegGroupL', '#orbitLegGroupR'], { rotation: 0 }, 10.3);
    tl.set(['#orbitArmGroupL', '#orbitArmGroupR'], { rotation: 0 }, 10.3);

    tl.to('#orbitHeadGroup', { rotation: 8, duration: 0.4 }, 9.65);
    tl.to('#orbitHeadGroup', { y: -2, duration: 0.2, yoyo: true, repeat: 1 }, 10.35);

    tl.to('#folioCameraStage', {
      scale: 0.96,
      duration: 0.9,
      ease: 'power1.out',
    }, 9.55);

    tl.addLabel('kf09', 10.45);
    tl.call(() => setCurrentKeyframe('KF09'), [], 10.45);

    tl.to({}, { duration: 0.75 }, 10.45);

    tl.addLabel('reset', 11.0);

    tl.to(['#trace1', '#trace2'], { opacity: 0, duration: 0.25 }, 11.0);

    tl.to('#browserContent', { opacity: 0, duration: 0.2 }, 11.0);
    tl.to('#browserPanel', {
      scaleY: 0.08,
      y: 18,
      opacity: 0.35,
      duration: 0.4,
      ease: 'power2.in',
    }, 11.2);

    tl.to('#linkageStrip', { scaleX: 0, opacity: 0, duration: 0.3 }, 11.15);

    tl.to('#phoneContent', { opacity: 0, duration: 0.2 }, 11.1);
    tl.to('#phonePanel', {
      scaleY: 0.08,
      y: 14,
      opacity: 0.35,
      duration: 0.4,
      ease: 'power2.in',
    }, 11.25);

    tl.to('#pullTabGroup', { x: 0, duration: 0.35 }, 11.1);

    tl.to('#componentCard', {
      x: CARD_START_X,
      y: 256,
      scaleX: 1,
      rotation: 0,
      opacity: 0,
      duration: 0.6,
      ease: 'power2.inOut',
    }, 11.2);
    tl.set('#cardKeyTab', { x: 4 }, 11.5);
    tl.to('#cardWaitOutline', { opacity: 0.75, duration: 0.25 }, 11.5);

    tl.to('#statusChipBg', { fill: 'none', duration: 0.2 }, 11.2);
    tl.set('#statusTextPass', { opacity: 0 }, 11.2);
    tl.set('#statusTextBuild', { opacity: 1 }, 11.2);
    tl.set('#revText04', { opacity: 0 }, 11.2);
    tl.set('#revText03', { opacity: 1 }, 11.2);

    tl.set('#visorSmileSuccess', { opacity: 0 }, 11.4);
    tl.set('#visorSmileNeutral', { opacity: 1 }, 11.4);

    tl.to('#orbitRig', {
      x: ORBIT_START_X,
      y: 186,
      duration: 0.7,
      ease: 'power2.inOut',
    }, 11.2);
    tl.to('#orbitLegGroupL', { rotation: 10, duration: 0.16, yoyo: true, repeat: 3 }, 11.2);
    tl.to('#orbitLegGroupR', { rotation: -10, duration: 0.16, yoyo: true, repeat: 3 }, 11.2);
    tl.set(['#orbitLegGroupL', '#orbitLegGroupR'], { rotation: 0 }, 11.85);
    tl.to('#orbitHeadGroup', { rotation: 0, y: 0, duration: 0.4 }, 11.5);

    tl.to('#folioCameraStage', {
      scale: 1,
      duration: 0.5,
      ease: 'power1.inOut',
    }, 11.5);

    // Loop-end clean-up as seek-safe sets (was a tl.call)
    tl.set('#trace1', { strokeDashoffset: len1 }, 11.95);
    tl.set('#trace2', { strokeDashoffset: len2 }, 11.95);
    tl.set('#browserActiveHighlight', { opacity: 0 }, 11.95);
    tl.set('#phoneActiveHighlight', { opacity: 0 }, 11.95);

    // ──────────────────────────────────────────────────────────
    // OBSERVERS: Pause when offscreen or tab hidden.
    // Resume only when BOTH the hero is in view AND the tab is visible AND not manually paused.
    // ──────────────────────────────────────────────────────────
    const container = containerRef.current;
    let observer: IntersectionObserver | null = null;

    const shouldPlay = () =>
      !isPausedManuallyRef.current && isInViewRef.current && !document.hidden;

    const syncPlayback = () => {
      const t = masterTimelineRef.current;
      if (!t) return;
      if (shouldPlay()) {
        if (t.paused()) {
          t.play();
          setIsPlaying(true);
        }
      } else if (!t.paused()) {
        t.pause();
        setIsPlaying(false);
      }
    };

    if (container && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isInViewRef.current = entry.isIntersecting && entry.intersectionRatio >= 0.15;
          });
          syncPlayback();
        },
        { threshold: [0, 0.15, 0.5] }
      );
      observer.observe(container);
    }

    const handleVisibilityChange = () => {
      syncPlayback();
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    // QA/inspection hooks: dev builds, or builds with NEXT_PUBLIC_FOLIO_QA=1. Never in plain production.
    const applySeekParam = () => {
      if (typeof window === 'undefined') return;
      const params = new URLSearchParams(window.location.search);
      const targetKf = params.get('kf');
      if (targetKf && tl.labels[targetKf.toLowerCase()] !== undefined) {
        isPausedManuallyRef.current = true;
        tl.seek(targetKf.toLowerCase());
        tl.pause();
        setIsPlaying(false);
        setCurrentKeyframe(targetKf.toUpperCase());
      }
    };

    type QaWindow = Window & {
      __folioTimeline?: gsap.core.Timeline;
      __seekKeyframe?: (kf: string) => void;
    };

    if (QA_HOOKS_ENABLED && typeof window !== 'undefined') {
      applySeekParam();

      const win = window as QaWindow;
      win.__folioTimeline = tl;
      win.__seekKeyframe = (kf: string) => {
        isPausedManuallyRef.current = true;
        const normalized = kf.toLowerCase();
        if (tl.labels[normalized] !== undefined) {
          tl.seek(normalized);
          tl.pause();
          setIsPlaying(false);
          setCurrentKeyframe(kf.toUpperCase());
        }
      };

      window.addEventListener('popstate', applySeekParam);
    }

    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (QA_HOOKS_ENABLED && typeof window !== 'undefined') {
        window.removeEventListener('popstate', applySeekParam);
        const win = window as QaWindow;
        delete win.__folioTimeline;
        delete win.__seekKeyframe;
      }
      tl.kill();
      masterTimelineRef.current = null;
    };
  }, [svgRef, containerRef, isReducedMotion]);

  // Toggle Play / Pause function
  const togglePlay = useCallback(() => {
    const tl = masterTimelineRef.current;
    if (!tl) return;
    if (!tl.paused()) {
      isPausedManuallyRef.current = true;
      tl.pause();
      setIsPlaying(false);
    } else {
      isPausedManuallyRef.current = false;
      tl.play();
      setIsPlaying(true);
    }
  }, []);

  return {
    isPlaying,
    currentKeyframe,
    isReducedMotion,
    togglePlay,
  };
};

export default useFolioTimeline;