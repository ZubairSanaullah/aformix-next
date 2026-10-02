'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';

interface UseFolioTimelineOptions {
  svgRef: React.RefObject<SVGSVGElement | null>;
  containerRef: React.RefObject<HTMLElement | null>;
}

export const useFolioTimeline = ({ svgRef, containerRef }: UseFolioTimelineOptions) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentKeyframe, setCurrentKeyframe] = useState<string>('KF01');
  const [isReducedMotion, setIsReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const masterTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const isPausedManuallyRef = useRef<boolean>(false);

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
      // Reduced motion: Ensure scene is resolved to static KF09 state immediately
      if (svg) {
        gsap.set('#browserPanel', { transform: 'translate(52px, 64px) scaleY(1)', opacity: 1 });
        gsap.set('#phonePanel', { transform: 'translate(246px, 50px) scaleY(1)', opacity: 1 });
        gsap.set('#linkageStrip', { transform: 'scaleX(1)', opacity: 1 });
        gsap.set('#componentCard', { transform: 'translate(104px, 242px) scaleX(1)', opacity: 1 });
        gsap.set('#cardKeyTab', { x: 32 });
        gsap.set('#cardWaitOutline', { opacity: 0 });
        gsap.set('#trace1', { opacity: 1, strokeDashoffset: 0 });
        gsap.set('#trace2', { opacity: 1, strokeDashoffset: 0 });
        gsap.set('#failedTrace', { opacity: 0 });
        gsap.set('#statusChipBg', { fill: '#009FA8' });
        gsap.set('#statusChipBg', { fill: '#009FA8' });
        gsap.set('#statusTextBuild', { opacity: 0 });
        gsap.set('#statusTextTest', { opacity: 0 });
        gsap.set('#statusTextPass', { opacity: 1 });
        gsap.set('#revText03', { opacity: 0 });
        gsap.set('#revText04', { opacity: 1 });
        gsap.set('#orbitRig', { x: 366, y: 186, scale: 0.92 });
        gsap.set('#orbitArmGroupL', { rotation: 0 });
        gsap.set('#orbitForearmGroupL', { rotation: 0 });
        gsap.set('#orbitArmGroupR', { rotation: 0 });
        gsap.set('#orbitForearmGroupR', { rotation: 0 });
        gsap.set('#orbitLegGroupL', { rotation: 0 });
        gsap.set('#orbitLegGroupR', { rotation: 0 });
        gsap.set('#visorSmileNeutral', { opacity: 0 });
        gsap.set('#visorSmileSuccess', { opacity: 1 });
        gsap.set('#folioCameraStage', { transform: 'scale(0.96)', transformOrigin: '260px 185px' });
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
      x: 320,
      y: 256,
      scaleX: 1,
      rotation: 0,
      opacity: 1,
    });
    gsap.set('#cardKeyTab', { x: 4 }); // starts reversed
    gsap.set('#cardWaitOutline', { opacity: 0.4 });

    // Traces setup
    const trace1 = svg.querySelector<SVGPathElement>('#trace1');
    const trace2 = svg.querySelector<SVGPathElement>('#trace2');
    const len1 = trace1?.getTotalLength() || 180;
    const len2 = trace2?.getTotalLength() || 180;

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
    gsap.set('#failedTrace', { opacity: 0 });
    gsap.set('#gapBracketGroup', { opacity: 0 });

    // Orbit Rig initial position and posture
    gsap.set('#orbitRig', { x: 75, y: 186, scale: 0.92 });
    gsap.set('#orbitHeadGroup', { transformOrigin: '0px 0px', rotation: 0, y: 0 });
    gsap.set('#orbitArmGroupL', { transformOrigin: '0px 0px', rotation: 0 });
    gsap.set('#orbitForearmGroupL', { transformOrigin: '0px 0px', rotation: 0 });
    gsap.set('#orbitArmGroupR', { transformOrigin: '0px 0px', rotation: 0 });
    gsap.set('#orbitForearmGroupR', { transformOrigin: '0px 0px', rotation: 0 });
    gsap.set('#orbitLegGroupL', { transformOrigin: '0px 0px', rotation: 0 });
    gsap.set('#orbitLegGroupR', { transformOrigin: '0px 0px', rotation: 0 });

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

    // ──────────────────────────────────────────────────────────
    // KF01: 0 – 1.0s — QUIET INITIAL STATE
    // ──────────────────────────────────────────────────────────
    tl.addLabel('kf01', 0);
    tl.call(() => setCurrentKeyframe('KF01'), [], 0.05);

    // Subtle blink
    tl.set('#visorSmileNeutral', { opacity: 0 }, 0.55);
    tl.set('#visorBlink', { opacity: 1 }, 0.55);
    tl.set('#visorSmileNeutral', { opacity: 1 }, 0.7);
    tl.set('#visorBlink', { opacity: 0 }, 0.7);

    // ──────────────────────────────────────────────────────────
    // KF02: 1.0 – 2.0s — ORBIT GLIDES TOWARD PULL TAB
    // ──────────────────────────────────────────────────────────
    tl.addLabel('kf02', 1.0);
    tl.call(() => setCurrentKeyframe('KF02'), [], 1.0);

    // Head turns to lead gaze toward tab and mechanism
    tl.to('#orbitHeadGroup', { rotation: -10, duration: 0.35 }, 1.0);
    // Body glides smoothly toward tab at left
    tl.to('#orbitRig', { x: 38, y: 184, duration: 0.85, ease: 'power2.out' }, 1.05);
    // Walking leg sway (feet grounded)
    tl.to('#orbitLegGroupL', { rotation: 10, duration: 0.2, yoyo: true, repeat: 3 }, 1.05);
    tl.to('#orbitLegGroupR', { rotation: -10, duration: 0.2, yoyo: true, repeat: 3 }, 1.05);

    // ──────────────────────────────────────────────────────────
    // KF03: 2.0 – 3.2s — PHYSICAL CONTACT: GRIP PULL TAB & BROWSER RISE
    // ──────────────────────────────────────────────────────────
    tl.addLabel('kf03', 2.0);
    tl.call(() => setCurrentKeyframe('KF03'), [], 2.0);

    // Orbit's left arm reaches and hand physically contacts pull tab at (36, 246)
    tl.to('#orbitArmGroupL', { rotation: -42, duration: 0.3, ease: 'power2.out' }, 2.0);
    tl.to('#orbitForearmGroupL', { rotation: -12, duration: 0.3 }, 2.0);

    // Physical pull: Orbit pulls tab leftwards
    tl.to('#pullTabGroup', { x: -14, duration: 0.4, ease: 'power1.in' }, 2.35);
    tl.to('#orbitArmGroupL', { rotation: -52, duration: 0.4, ease: 'power1.in' }, 2.35);

    // Browser panel springs upright out of die-cut void
    // Slow start, fast rise, ~5° overshoot, settle in ~350ms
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

    // Browser content UI prints into place
    tl.to('#browserContent', { opacity: 1, duration: 0.3, ease: 'power1.out' }, 2.9);

    // ──────────────────────────────────────────────────────────
    // KF04: 3.2 – 4.3s — LINKAGE SLIDES, PHONE RISES
    // ──────────────────────────────────────────────────────────
    tl.addLabel('kf04', 3.2);
    tl.call(() => setCurrentKeyframe('KF04'), [], 3.2);

    // Orbit releases pull tab and turns gaze to mechanism
    tl.to('#orbitArmGroupL', { rotation: 0, duration: 0.3 }, 3.2);
    tl.to('#orbitForearmGroupL', { rotation: 0, duration: 0.3 }, 3.2);
    tl.to('#orbitHeadGroup', { rotation: 8, duration: 0.4 }, 3.2);

    // Linkage strip slides from browser edge towards phone
    tl.to('#linkageStrip', {
      scaleX: 1,
      opacity: 1,
      duration: 0.4,
      ease: 'power2.out',
    }, 3.35);

    // Phone panel rises upright out of its void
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

    // Phone content prints
    tl.to('#phoneContent', { opacity: 1, duration: 0.3, ease: 'power1.out' }, 3.95);

    // ──────────────────────────────────────────────────────────
    // KF05: 4.3 – 5.5s — MOVE TO CARD & CARRY DIRECTLY TO SOCKET
    // ──────────────────────────────────────────────────────────
    tl.addLabel('kf05', 4.3);
    tl.call(() => setCurrentKeyframe('KF05'), [], 4.3);

    // Orbit turns and walks over to the component card at (320, 256)
    tl.to('#orbitRig', { x: 285, y: 184, duration: 0.45, ease: 'power2.inOut' }, 4.3);
    tl.to('#orbitHeadGroup', { rotation: 12, duration: 0.25 }, 4.3);
    tl.to('#orbitLegGroupL', { rotation: 12, duration: 0.15, yoyo: true, repeat: 3 }, 4.3);
    tl.to('#orbitLegGroupR', { rotation: -12, duration: 0.15, yoyo: true, repeat: 3 }, 4.3);

    // Both hands physically grip the card edges
    tl.to('#orbitArmGroupL', { rotation: -26, duration: 0.2 }, 4.75);
    tl.to('#orbitForearmGroupL', { rotation: -10, duration: 0.2 }, 4.75);
    tl.to('#orbitArmGroupR', { rotation: 26, duration: 0.2 }, 4.75);
    tl.to('#orbitForearmGroupR', { rotation: 10, duration: 0.2 }, 4.75);

    // Orbit lifts card from floor outline
    tl.to('#componentCard', { y: 234, duration: 0.22, ease: 'power2.out' }, 4.9);
    tl.to('#cardWaitOutline', { opacity: 0.15, duration: 0.2 }, 4.9);

    // Orbit CARRIES the card directly toward the socket entrance!
    // Orbit approaches from the right, stopping at x=162 so the entire socket and card are visible.
    // Card arrives at socket mouth at x=124.
    tl.to('#orbitRig', { x: 162, duration: 0.55, ease: 'power2.inOut' }, 5.05);
    tl.to('#componentCard', { x: 124, duration: 0.55, ease: 'power2.inOut' }, 5.05);
    tl.to('#orbitLegGroupL', { rotation: 12, duration: 0.14, yoyo: true, repeat: 3 }, 5.05);
    tl.to('#orbitLegGroupR', { rotation: -12, duration: 0.14, yoyo: true, repeat: 3 }, 5.05);

    // Orbit hands adjust to carrying stance
    tl.to('#orbitArmGroupL', { rotation: -34, duration: 0.3 }, 5.2);
    tl.to('#orbitArmGroupR', { rotation: -10, duration: 0.3 }, 5.2);

    // ──────────────────────────────────────────────────────────
    // KF06: 5.7s – 7.0s — FAILURE STATE AT THE SOCKET! (P0 CRITICAL)
    // ──────────────────────────────────────────────────────────
    // 5.55s - 5.68s: Card is pushed toward socket entrance, collides with socket barrier
    tl.to('#componentCard', {
      x: 118,
      duration: 0.14,
      ease: 'power3.in',
    }, 5.55);

    // 5.68s - 5.75s: PHYSICAL STOP & RECOIL!
    // Card hits closed socket wall, rocks counterclockwise by -4.5°, stops at x=122
    tl.to('#componentCard', {
      x: 122,
      rotation: -4.5,
      duration: 0.12,
      ease: 'bounce.out',
    }, 5.68);

    // Hands recoil back with card (physically attached and gripping card)
    tl.to('#orbitArmGroupL', { rotation: -30, duration: 0.12 }, 5.68);
    tl.to('#orbitArmGroupR', { rotation: -6, duration: 0.12 }, 5.68);

    // FAILED TEAL TRACE: Begins at socket (102, 254) to jammed card (122, 254)
    tl.set('#failedTrace', { opacity: 0.85, strokeDashoffset: 0 }, 5.7);

    // GAP MEASUREMENT BRACKET & TICKS: Appears spanning the 18px gap (104..122)
    tl.set('#gapBracketGroup', { opacity: 1 }, 5.7);

    // STATUS CHIP: Switches to hollow TEST chip
    tl.set('#statusTextBuild', { opacity: 0 }, 5.7);
    tl.set('#statusTextTest', { opacity: 1 }, 5.7);

    // VISOR: Orbit switches to puzzled / questioning expression
    tl.set('#visorSmileNeutral', { opacity: 0 }, 5.7);
    tl.set('#visorSmilePuzzled', { opacity: 1 }, 5.7);

    // Orbit head tilts downward looking directly at the mismatch
    tl.to('#orbitHeadGroup', { rotation: -14, duration: 0.2 }, 5.65);

    // Labeled KF06 state is placed at 5.75s: ALL FAILURE BEATS ARE VISIBLY ACTIVE!
    tl.addLabel('kf06', 5.75);
    tl.call(() => setCurrentKeyframe('KF06'), [], 5.75);

    // HOLD FAILURE STATE rock-solid through remainder of KF06 (5.75 -> 7.0s)
    tl.to({}, { duration: 1.25 }, 5.75);

    // ──────────────────────────────────────────────────────────
    // KF07: 7.0 – 8.2s — INSPECTION & CORRECTION FLIP
    // ──────────────────────────────────────────────────────────
    tl.addLabel('kf07', 7.0);
    tl.call(() => setCurrentKeyframe('KF07'), [], 7.0);

    // Orbit pauses 0.35s: Gaze moves socket -> card -> socket
    tl.to('#orbitHeadGroup', { rotation: -18, duration: 0.15 }, 7.0); // gaze to socket
    tl.to('#orbitHeadGroup', { rotation: 6, duration: 0.15 }, 7.15);  // gaze to card
    tl.to('#orbitHeadGroup', { rotation: -14, duration: 0.15 }, 7.3); // gaze back to socket

    // Right arm points at the mismatch notch!
    tl.to('#orbitArmGroupR', { rotation: 38, duration: 0.18 }, 7.3);
    tl.to('#orbitForearmGroupR', { rotation: 15, duration: 0.18 }, 7.3);

    // Bracket and failed trace fade out as inspection concludes
    tl.to(['#gapBracketGroup', '#failedTrace'], { opacity: 0, duration: 0.15 }, 7.42);

    // Left hand pinches card edge to flip
    tl.to('#orbitArmGroupL', { rotation: -32, duration: 0.18 }, 7.45);

    // Card pulls back slightly and FLIPS (becomes visibly edge-on thin!)
    tl.to('#componentCard', {
      x: 130,
      rotation: 0,
      scaleX: 0.05,
      duration: 0.2,
      ease: 'power1.in',
    }, 7.5);

    // During edge-on flip, the key tab relocates to the correct right side
    tl.call(() => {
      gsap.set('#cardKeyTab', { x: 32 });
    }, [], 7.7);

    // Card expands back to full width in corrected orientation
    tl.to('#componentCard', {
      scaleX: 1,
      duration: 0.2,
      ease: 'power1.out',
    }, 7.7);

    // Right arm returns to holding stance
    tl.to('#orbitArmGroupR', { rotation: 18, duration: 0.2 }, 7.85);
    tl.to('#orbitForearmGroupR', { rotation: 0, duration: 0.2 }, 7.85);

    // ──────────────────────────────────────────────────────────
    // KF08: 8.2 – 9.2s — SUCCESSFUL SEATING & PASS
    // ──────────────────────────────────────────────────────────
    tl.addLabel('kf08', 8.2);
    tl.call(() => setCurrentKeyframe('KF08'), [], 8.2);

    // Orbit pushes the corrected card smoothly and flush into the socket
    tl.to('#componentCard', {
      x: 104,
      y: 242,
      rotation: 0,
      duration: 0.32,
      ease: 'power2.out',
    }, 8.2);
    tl.to('#orbitRig', { x: 148, duration: 0.32, ease: 'power2.out' }, 8.2);

    // Socket lock flash
    tl.to('#socketFrame', { strokeWidth: 3, duration: 0.12, yoyo: true, repeat: 1 }, 8.45);

    // Orbit's hands visibly release and return to resting stance
    tl.to('#orbitArmGroupL', { rotation: 0, duration: 0.3, ease: 'power2.out' }, 8.48);
    tl.to('#orbitForearmGroupL', { rotation: 0, duration: 0.3 }, 8.48);
    tl.to('#orbitArmGroupR', { rotation: 0, duration: 0.3, ease: 'power2.out' }, 8.48);
    tl.to('#orbitForearmGroupR', { rotation: 0, duration: 0.3 }, 8.48);

    // Teal connection traces draw to browser and phone base
    tl.set(['#trace1', '#trace2'], { opacity: 1 }, 8.48);
    tl.to('#trace1', { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out' }, 8.48);
    tl.to('#trace2', { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out' }, 8.55);

    // Browser and phone UI illuminate active reflow
    tl.to('#browserActiveHighlight', { opacity: 1, duration: 0.25 }, 8.65);
    tl.to('#phoneActiveHighlight', { opacity: 1, duration: 0.25 }, 8.7);

    // Status chip becomes filled teal PASS and revision REV 04
    tl.to('#statusChipBg', { fill: '#009FA8', duration: 0.2 }, 8.55);
    tl.set('#statusTextTest', { opacity: 0 }, 8.55);
    tl.set('#statusTextPass', { opacity: 1 }, 8.55);
    tl.set('#revText03', { opacity: 0 }, 8.55);
    tl.set('#revText04', { opacity: 1 }, 8.55);

    // Visor switches to broad success smile arc
    tl.set('#visorSmilePuzzled', { opacity: 0 }, 8.55);
    tl.set('#visorSmileSuccess', { opacity: 1 }, 8.55);

    // ──────────────────────────────────────────────────────────
    // KF09: FINISHED PRODUCT & STEP ASIDE (P1-6 GROUNDED)
    // ──────────────────────────────────────────────────────────
    // Orbit steps aside toward ~84% (x: 366) in relaxed upright stance
    tl.to('#orbitRig', { x: 366, duration: 0.65, ease: 'power2.out' }, 9.2);
    tl.to('#orbitLegGroupL', { rotation: 10, duration: 0.16, yoyo: true, repeat: 3 }, 9.2);
    tl.to('#orbitLegGroupR', { rotation: -10, duration: 0.16, yoyo: true, repeat: 3 }, 9.2);

    // Ensure legs and feet are firmly grounded at 0° in resting stance
    tl.set(['#orbitLegGroupL', '#orbitLegGroupR'], { rotation: 0 }, 9.85);
    tl.set(['#orbitArmGroupL', '#orbitArmGroupR', '#orbitForearmGroupL', '#orbitForearmGroupR'], { rotation: 0 }, 9.85);

    // Labeled KF09 state holds at completed stance
    tl.addLabel('kf09', 9.85);
    tl.call(() => setCurrentKeyframe('KF09'), [], 9.85);

    // Subtle proud nod / weight shift
    tl.to('#orbitHeadGroup', { rotation: -6, duration: 0.4 }, 9.35);
    tl.to('#orbitHeadGroup', { y: -2, duration: 0.2, yoyo: true, repeat: 1 }, 9.85);

    // Camera ease 100% -> 96%
    tl.to('#folioCameraStage', {
      scale: 0.96,
      duration: 0.9,
      ease: 'power1.out',
    }, 9.3);

    // Hold finished product
    tl.to({}, { duration: 0.95 }, 9.85);

    // ──────────────────────────────────────────────────────────
    // RESET: 10.8 – 12.0s — AUTHORED RETURN TO KF01 (NO REVERSE)
    // ──────────────────────────────────────────────────────────
    tl.addLabel('reset', 10.8);

    // Traces retract
    tl.to(['#trace1', '#trace2'], { opacity: 0, duration: 0.25 }, 10.8);

    // Panels fold down flat into voids
    tl.to('#browserContent', { opacity: 0, duration: 0.2 }, 10.8);
    tl.to('#browserPanel', {
      scaleY: 0.08,
      y: 18,
      opacity: 0.35,
      duration: 0.4,
      ease: 'power2.in',
    }, 11.0);

    tl.to('#linkageStrip', { scaleX: 0, opacity: 0, duration: 0.3 }, 10.95);

    tl.to('#phoneContent', { opacity: 0, duration: 0.2 }, 10.9);
    tl.to('#phonePanel', {
      scaleY: 0.08,
      y: 14,
      opacity: 0.35,
      duration: 0.4,
      ease: 'power2.in',
    }, 11.05);

    // Pull tab returns
    tl.to('#pullTabGroup', { x: 0, duration: 0.35 }, 11.0);

    // Card sinks from socket and returns to waiting outline (reversed again)
    tl.to('#componentCard', {
      x: 320,
      y: 256,
      scaleX: 1,
      rotation: 0,
      duration: 0.6,
      ease: 'power2.inOut',
    }, 11.0);
    tl.call(() => {
      gsap.set('#cardKeyTab', { x: 4 });
    }, [], 11.3);
    tl.to('#cardWaitOutline', { opacity: 0.4, duration: 0.25 }, 11.3);

    // Status chip returns to BUILD and REV 03
    tl.to('#statusChipBg', { fill: 'none', duration: 0.2 }, 11.1);
    tl.set('#statusTextPass', { opacity: 0 }, 11.1);
    tl.set('#statusTextBuild', { opacity: 1 }, 11.1);
    tl.set('#revText04', { opacity: 0 }, 11.1);
    tl.set('#revText03', { opacity: 1 }, 11.1);

    // Visor returns to neutral
    tl.set('#visorSmileSuccess', { opacity: 0 }, 11.3);
    tl.set('#visorSmileNeutral', { opacity: 1 }, 11.3);

    // Orbit glides back to initial position (75, 186)
    tl.to('#orbitRig', {
      x: 75,
      y: 186,
      duration: 0.7,
      ease: 'power2.inOut',
    }, 11.1);
    tl.to('#orbitLegGroupL', { rotation: 10, duration: 0.16, yoyo: true, repeat: 3 }, 11.1);
    tl.to('#orbitLegGroupR', { rotation: -10, duration: 0.16, yoyo: true, repeat: 3 }, 11.1);
    tl.set(['#orbitLegGroupL', '#orbitLegGroupR'], { rotation: 0 }, 11.8);
    tl.to('#orbitHeadGroup', { rotation: 0, y: 0, duration: 0.4 }, 11.4);

    // Camera resets to scale 1
    tl.to('#folioCameraStage', {
      scale: 1,
      duration: 0.5,
      ease: 'power1.inOut',
    }, 11.4);

    // Reset traces for next loop
    tl.call(() => {
      gsap.set('#trace1', { strokeDashoffset: len1 });
      gsap.set('#trace2', { strokeDashoffset: len2 });
      gsap.set('#browserActiveHighlight', { opacity: 0 });
      gsap.set('#phoneActiveHighlight', { opacity: 0 });
    }, [], 11.95);

    // ──────────────────────────────────────────────────────────
    // OBSERVERS: Pause when offscreen or tab hidden
    // ──────────────────────────────────────────────────────────
    const container = containerRef.current;
    let observer: IntersectionObserver | null = null;

    if (container && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting || entry.intersectionRatio < 0.15) {
              if (masterTimelineRef.current && masterTimelineRef.current.isActive()) {
                masterTimelineRef.current.pause();
                setIsPlaying(false);
              }
            } else {
              if (!isPausedManuallyRef.current && masterTimelineRef.current && !masterTimelineRef.current.isActive()) {
                masterTimelineRef.current.play();
                setIsPlaying(true);
              }
            }
          });
        },
        { threshold: [0, 0.15, 0.5] }
      );
      observer.observe(container);
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        masterTimelineRef.current?.pause();
        setIsPlaying(false);
      } else {
        if (!isPausedManuallyRef.current) {
          masterTimelineRef.current?.play();
          setIsPlaying(true);
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Optional internal state/inspection hook (non-public implementation per P1-4)
    if (typeof window !== 'undefined') {
      const win = window as Window & {
        __folioTimeline?: gsap.core.Timeline;
        __seekKeyframe?: (kf: string) => void;
      };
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

      const params = new URLSearchParams(window.location.search);
      const targetKf = params.get('kf');
      if (targetKf && tl.labels[targetKf.toLowerCase()] !== undefined) {
        isPausedManuallyRef.current = true;
        tl.seek(targetKf.toLowerCase());
        tl.pause();
        setIsPlaying(false);
        setCurrentKeyframe(targetKf.toUpperCase());
      }
    }

    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      tl.kill();
      masterTimelineRef.current = null;
    };
  }, [svgRef, containerRef, isReducedMotion]);

  // Toggle Play / Pause function
  const togglePlay = useCallback(() => {
    const tl = masterTimelineRef.current;
    if (!tl) return;
    if (tl.isActive()) {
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
