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
        gsap.set('#browserPanel', { x: 52, y: 64, scaleY: 1, opacity: 1 });
        gsap.set('#phonePanel', { x: 246, y: 50, scaleY: 1, opacity: 1 });
        gsap.set('#linkageStrip', { scaleX: 1, opacity: 1 });
        gsap.set('#componentCard', { x: 362, y: 255, scaleX: 1, rotation: 0, opacity: 1 });
        gsap.set('#cardKeyTab', { x: 30 });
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
        gsap.set('#orbitLegGroupL', { transformOrigin: '40px 92px', rotation: 0 });
        gsap.set('#orbitLegGroupR', { transformOrigin: '60px 92px', rotation: 0 });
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
      x: 125,
      y: 256,
      scaleX: 1,
      rotation: 0,
      opacity: 0,
    });
    gsap.set('#cardKeyTab', { x: 4 }); // starts reversed on top-left of card
    gsap.set('#cardWaitOutline', { opacity: 0.75 });
    gsap.set('#cardEdgeSpine', { opacity: 0 });

    // Traces setup
    const trace1 = svg.querySelector<SVGPathElement>('#trace1');
    const trace2 = svg.querySelector<SVGPathElement>('#trace2');
    const len1 = trace1?.getTotalLength() || 240;
    const len2 = trace2?.getTotalLength() || 240;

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

    // Orbit Rig initial position and posture (ONE coherent character around 20% position, clear of card outline and pull tab)
    gsap.set('#orbitRig', { x: 62, y: 186, scale: 0.92 });
    gsap.set('#orbitHeadGroup', { transformOrigin: '50px 62px', rotation: 0, x: 0, y: 0 });
    gsap.set('#orbitArmGroupL', { transformOrigin: '0 0', rotation: 0 });
    gsap.set('#orbitArmGroupR', { transformOrigin: '0 0', rotation: 0 });
    gsap.set('#orbitLegGroupL', { transformOrigin: '40px 92px', rotation: 0 });
    gsap.set('#orbitLegGroupR', { transformOrigin: '60px 92px', rotation: 0 });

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
    // KF01: 0 – 1.0s — QUIET INITIAL STATE (20% STAGE POSITION)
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
    // Head turns to lead gaze toward tab
    tl.to('#orbitHeadGroup', { rotation: -14, duration: 0.35 }, 1.0);
    // Body glides smoothly toward tab at left (x = 28)
    tl.to('#orbitRig', { x: 28, duration: 0.85, ease: 'power2.out' }, 1.05);
    // Walking leg sway (feet grounded)
    tl.to('#orbitLegGroupL', { rotation: 10, duration: 0.2, yoyo: true, repeat: 3 }, 1.05);
    tl.to('#orbitLegGroupR', { rotation: -10, duration: 0.2, yoyo: true, repeat: 3 }, 1.05);
    tl.set(['#orbitLegGroupL', '#orbitLegGroupR'], { rotation: 0 }, 1.9);

    tl.addLabel('kf02', 1.6);
    tl.call(() => setCurrentKeyframe('KF02'), [], 1.6);

    // ──────────────────────────────────────────────────────────
    // KF03: 2.0 – 3.2s — PHYSICAL CONTACT: GRIP PULL TAB & BROWSER RISE
    // ──────────────────────────────────────────────────────────
    // Orbit's left arm swings up and horizontally to the left (rotation +88°), hand sits directly ON pull tab!
    tl.to('#orbitArmGroupL', { rotation: 88, duration: 0.35, ease: 'power2.out' }, 2.0);

    // Physical pull: Orbit pulls tab leftwards, hand moves with tab
    tl.to('#pullTabGroup', { x: -14, duration: 0.4, ease: 'power1.in' }, 2.35);
    tl.to('#orbitArmGroupL', { rotation: 98, duration: 0.4, ease: 'power1.in' }, 2.35);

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

    // Browser content UI prints into place
    tl.to('#browserContent', { opacity: 1, duration: 0.3, ease: 'power1.out' }, 2.9);

    // Labeled KF03 checkpoint at full browser rise with hand gripping tab (2.95s)
    tl.addLabel('kf03', 2.95);
    tl.call(() => setCurrentKeyframe('KF03'), [], 2.95);

    // ──────────────────────────────────────────────────────────
    // KF04: 3.2 – 4.3s — LINKAGE SLIDES, PHONE RISES
    // ──────────────────────────────────────────────────────────
    // Orbit releases pull tab and turns gaze toward mechanism
    tl.to('#orbitArmGroupL', { rotation: 0, duration: 0.3 }, 3.2);
    tl.to('#pullTabGroup', { x: 0, duration: 0.3 }, 3.2);
    tl.to('#orbitHeadGroup', { rotation: 10, duration: 0.4 }, 3.2);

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

    // Labeled KF04 checkpoint at full phone rise (4.05s)
    tl.addLabel('kf04', 4.05);
    tl.call(() => setCurrentKeyframe('KF04'), [], 4.05);

    // ──────────────────────────────────────────────────────────
    // KF05: 4.3 – 5.5s — MOVE TO CARD & TWO-HAND CARRY ACROSS FLOOR
    // ──────────────────────────────────────────────────────────
    // Orbit walks over to the staging card outline at x = 125
    tl.to('#orbitRig', { x: 95, duration: 0.45, ease: 'power2.inOut' }, 4.3);
    tl.to('#orbitHeadGroup', { rotation: 12, duration: 0.25 }, 4.3);
    tl.to('#orbitLegGroupL', { rotation: 12, duration: 0.15, yoyo: true, repeat: 2 }, 4.3);
    tl.to('#orbitLegGroupR', { rotation: -12, duration: 0.15, yoyo: true, repeat: 2 }, 4.3);
    tl.set(['#orbitLegGroupL', '#orbitLegGroupR'], { rotation: 0 }, 4.75);

    // Both oversized hands physically reach forward and grip the card (card becomes solid)
    tl.to('#orbitArmGroupL', { rotation: -36, duration: 0.2 }, 4.75);
    tl.to('#orbitArmGroupR', { rotation: -26, duration: 0.2 }, 4.75);
    tl.to('#componentCard', { opacity: 1, duration: 0.15 }, 4.75);

    // Orbit lifts card from staging outline
    tl.to('#componentCard', { y: 242, duration: 0.22, ease: 'power2.out' }, 4.88);
    tl.to('#cardWaitOutline', { opacity: 0.2, duration: 0.2 }, 4.88);

    // Orbit CARRIES the card directly toward the right-hand socket!
    // Card stays securely clamped between hands throughout motion (held at x=248 in front of Orbit).
    tl.to('#orbitRig', { x: 215, duration: 0.58, ease: 'power2.inOut' }, 5.05);
    tl.to('#componentCard', { x: 248, duration: 0.58, ease: 'power2.inOut' }, 5.05);
    tl.to('#orbitLegGroupL', { rotation: 12, duration: 0.14, yoyo: true, repeat: 3 }, 5.05);
    tl.to('#orbitLegGroupR', { rotation: -12, duration: 0.14, yoyo: true, repeat: 3 }, 5.05);
    tl.set(['#orbitLegGroupL', '#orbitLegGroupR'], { rotation: 0 }, 5.65);

    // Labeled KF05 state at peak carry (5.35s): TWO-HAND CARD CARRY PROOF
    tl.addLabel('kf05', 5.35);
    tl.call(() => setCurrentKeyframe('KF05'), [], 5.35);

    // ──────────────────────────────────────────────────────────
    // KF06: 5.65s – 7.0s — WRONG INSERTION AT SOCKET (P0 CRITICAL)
    // ──────────────────────────────────────────────────────────
    // Card reaches socket mouth, stopped by mismatched key tab at x = 270 (right edge at 318, 26px before 344)
    tl.to('#componentCard', {
      x: 270,
      y: 255,
      duration: 0.18,
      ease: 'power3.in',
    }, 5.55);
    tl.to('#orbitRig', {
      x: 215,
      duration: 0.18,
      ease: 'power3.in',
    }, 5.55);

    // 5.73s: PHYSICAL STOP & RECOIL!
    // Card rocks counterclockwise by -5.5° and physically stops at x=270 (right edge at 318)
    // leaving a clearly visible 26px gap to socket entrance (x=344).
    tl.to('#componentCard', {
      rotation: -5.5,
      duration: 0.12,
      ease: 'bounce.out',
    }, 5.73);

    // Hands recoil back with card (physically attached and gripping card)
    tl.to('#orbitArmGroupL', { rotation: -30, duration: 0.12 }, 5.73);
    tl.to('#orbitArmGroupR', { rotation: -18, duration: 0.12 }, 5.73);

    // FAILED TEAL TRACE: Begins at socket connection area toward destination and stops abruptly
    tl.set('#failedTraceGroup', { opacity: 1 }, 5.75);

    // GAP MEASUREMENT BRACKET & TICKS: Appears spanning the 26px gap (318..344)
    tl.set('#gapBracketGroup', { opacity: 1 }, 5.75);

    // STATUS CHIP: Switches to hollow TEST chip
    tl.set('#statusTextBuild', { opacity: 0 }, 5.75);
    tl.set('#statusTextTest', { opacity: 1 }, 5.75);

    // VISOR: Orbit switches to puzzled / questioning expression
    tl.set('#visorSmileNeutral', { opacity: 0 }, 5.75);
    tl.set('#visorSmilePuzzled', { opacity: 1 }, 5.75);

    // Orbit head tilts downward looking directly at the mismatch gap
    tl.to('#orbitHeadGroup', { rotation: -14, duration: 0.2 }, 5.73);

    // Labeled KF06 state at 5.85s: ALL FAILURE BEATS ARE VISIBLY ACTIVE!
    tl.addLabel('kf06', 5.85);
    tl.call(() => setCurrentKeyframe('KF06'), [], 5.85);

    // HOLD FAILURE STATE rock-solid through remainder of KF06 (5.85 -> 7.0s)
    tl.to({}, { duration: 1.15 }, 5.85);

    // ──────────────────────────────────────────────────────────
    // KF07: 7.0 – 8.3s — INSPECTION & CORRECTION FLIP (TWO PROVEN REAL FRAMES)
    // ──────────────────────────────────────────────────────────
    // Orbit pauses: Gaze moves socket -> card -> socket
    tl.to('#orbitHeadGroup', { rotation: -16, duration: 0.14 }, 7.0); // gaze to socket
    tl.to('#orbitHeadGroup', { rotation: 8, duration: 0.14 }, 7.14);   // gaze to card
    tl.to('#orbitHeadGroup', { rotation: -14, duration: 0.14 }, 7.28); // gaze back to socket

    // Bracket and failed trace fade out as inspection concludes
    tl.to(['#gapBracketGroup', '#failedTraceGroup'], { opacity: 0, duration: 0.15 }, 7.35);

    // Orbit pulls card back from socket mouth
    tl.to('#componentCard', {
      x: 225,
      y: 248,
      rotation: 0,
      duration: 0.22,
      ease: 'power2.out',
    }, 7.35);
    tl.to('#orbitRig', {
      x: 175,
      duration: 0.22,
      ease: 'power2.out',
    }, 7.35);
    tl.to('#orbitArmGroupL', { rotation: -36, duration: 0.2 }, 7.35);
    tl.to('#orbitArmGroupR', { rotation: -24, duration: 0.2 }, 7.35);

    // ── CAPTURE A (KF07-A): IMMEDIATELY AFTER PULL-BACK ──
    // Orbit has pulled card away from socket. Card is clearly visible (scaleX: 1),
    // visibly held between Orbit's fingers, hands attached to arms, NOT inside socket,
    // NOT yet become edge-on.
    tl.addLabel('kf07-a', 7.58);
    tl.call(() => setCurrentKeyframe('KF07-A'), [], 7.58);
    tl.to({}, { duration: 0.2 }, 7.58);

    // ── CAPTURE B (KF07-B): MID-FLIP EDGE-ON CORRECTION ──
    // Card rotates toward edge-on (scaleX: 0.16 with dark center spine)
    tl.to('#componentCard', {
      scaleX: 0.16,
      duration: 0.22,
      ease: 'power2.in',
    }, 7.78);
    tl.to('#cardEdgeSpine', { opacity: 1, duration: 0.15 }, 7.82);

    // Hands visibly pinch the top and bottom of the vertical card
    tl.to('#orbitArmGroupL', { rotation: -72, duration: 0.2 }, 7.78);
    tl.to('#orbitArmGroupR', { rotation: -35, duration: 0.2 }, 7.78);
    tl.to('#orbitHeadGroup', { rotation: 6, duration: 0.2 }, 7.78);

    // Hold edge-on moment: Card is extremely narrow (~8px), Orbit's fingers visibly connect,
    // socket visible behind/near the action.
    tl.addLabel('kf07-b', 8.02);
    tl.addLabel('kf07', 8.02);
    tl.call(() => setCurrentKeyframe('KF07-B'), [], 8.02);
    tl.to({}, { duration: 0.18 }, 8.02);

    // During edge-on flip, the key tab relocates to the correct right side (x = 30)
    tl.call(() => {
      gsap.set('#cardKeyTab', { x: 30 });
    }, [], 8.16);

    // Card expands back to full width in corrected orientation
    tl.to('#componentCard', {
      scaleX: 1,
      duration: 0.22,
      ease: 'power2.out',
    }, 8.22);
    tl.to('#cardEdgeSpine', { opacity: 0, duration: 0.12 }, 8.25);

    // Right and left arms return to holding stance
    tl.to('#orbitArmGroupR', { rotation: -26, duration: 0.2 }, 8.28);
    tl.to('#orbitArmGroupL', { rotation: -36, duration: 0.2 }, 8.28);

    // ──────────────────────────────────────────────────────────
    // KF08: 8.45 – 9.4s — SUCCESSFUL SEATING, COMPLETE TRACES, PASS & RELEASE
    // ──────────────────────────────────────────────────────────
    // Orbit pushes the corrected card smoothly and flush into the socket at x=362
    tl.to('#componentCard', {
      x: 362,
      y: 255,
      rotation: 0,
      duration: 0.35,
      ease: 'power2.out',
    }, 8.45);
    tl.to('#orbitRig', { x: 305, duration: 0.35, ease: 'power2.out' }, 8.45);

    // Socket lock flash
    tl.to('#socketFrame', { strokeWidth: 3, duration: 0.12, yoyo: true, repeat: 1 }, 8.8);

    // Orbit's hands VISIBLY RELEASE and move away from the component:
    // Orbit eases back to clear floor at x=195 — leaving traces, socket and card completely uncovered
    tl.to('#orbitRig', { x: 195, duration: 0.4, ease: 'power2.out' }, 8.85);
    tl.to('#orbitArmGroupL', { rotation: 0, duration: 0.3, ease: 'power2.out' }, 8.85);
    tl.to('#orbitArmGroupR', { rotation: 0, duration: 0.3, ease: 'power2.out' }, 8.85);

    // Teal connection traces draw to browser and phone base from socket (100% complete)
    tl.set(['#trace1', '#trace2'], { opacity: 1 }, 8.82);
    tl.to('#trace1', { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out' }, 8.82);
    tl.to('#trace2', { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out' }, 8.87);

    // Browser and phone UI illuminate active reflow
    tl.to('#browserActiveHighlight', { opacity: 1, duration: 0.25 }, 9.02);
    tl.to('#phoneActiveHighlight', { opacity: 1, duration: 0.25 }, 9.07);

    // Status chip becomes filled teal PASS and revision REV 04
    tl.to('#statusChipBg', { fill: '#009FA8', duration: 0.2 }, 8.97);
    tl.set('#statusTextTest', { opacity: 0 }, 8.97);
    tl.set('#statusTextPass', { opacity: 1 }, 8.97);
    tl.set('#revText03', { opacity: 0 }, 8.97);
    tl.set('#revText04', { opacity: 1 }, 8.97);

    // Visor switches to broad success smile arc
    tl.set('#visorSmilePuzzled', { opacity: 0 }, 8.97);
    tl.set('#visorSmileSuccess', { opacity: 1 }, 8.97);

    // Labeled KF08 checkpoint at 9.25s: TRACES 100% DRAWN, FULL FLUSH SEAT, PASS ACTIVE, HANDS RELEASED!
    tl.addLabel('kf08', 9.25);
    tl.call(() => setCurrentKeyframe('KF08'), [], 9.25);
    tl.to({}, { duration: 0.25 }, 9.25);

    // ──────────────────────────────────────────────────────────
    // KF09: 9.5 – 12.0s — FINISHED PRODUCT & ORBIT ON PAPER (x: 195)
    // ──────────────────────────────────────────────────────────
    // Orbit steps aside toward clear floor position (x: 195) remaining 100% on the paper floor leaf,
    // leaving socket, seated card, and PASS chip 100% visible and unobstructed
    tl.to('#orbitRig', { x: 195, duration: 0.85, ease: 'power2.out' }, 9.5);
    tl.to('#orbitLegGroupL', { rotation: 10, duration: 0.16, yoyo: true, repeat: 4 }, 9.5);
    tl.to('#orbitLegGroupR', { rotation: -10, duration: 0.16, yoyo: true, repeat: 4 }, 9.5);

    // Ensure legs, feet, arms are firmly grounded at 0° in resting stance
    tl.set(['#orbitLegGroupL', '#orbitLegGroupR'], { rotation: 0 }, 10.3);
    tl.set(['#orbitArmGroupL', '#orbitArmGroupR'], { rotation: 0 }, 10.3);

    // Orbit head tilts slightly rightward, proudly observing the completed system from the clear floor
    tl.to('#orbitHeadGroup', { rotation: 8, duration: 0.4 }, 9.65);
    tl.to('#orbitHeadGroup', { y: -2, duration: 0.2, yoyo: true, repeat: 1 }, 10.35);

    // Camera ease 100% -> 96%
    tl.to('#folioCameraStage', {
      scale: 0.96,
      duration: 0.9,
      ease: 'power1.out',
    }, 9.55);

    // Labeled KF09 state holds at completed stance (10.45s)
    tl.addLabel('kf09', 10.45);
    tl.call(() => setCurrentKeyframe('KF09'), [], 10.45);

    // Hold finished product with generous breathing room
    tl.to({}, { duration: 0.75 }, 10.45);

    // ──────────────────────────────────────────────────────────
    // RESET: 11.0 – 12.0s — AUTHORED RETURN TO KF01 (NO REVERSE)
    // ──────────────────────────────────────────────────────────
    tl.addLabel('reset', 11.0);

    // Traces retract
    tl.to(['#trace1', '#trace2'], { opacity: 0, duration: 0.25 }, 11.0);

    // Panels fold down flat into voids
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

    // Pull tab returns
    tl.to('#pullTabGroup', { x: 0, duration: 0.35 }, 11.1);

    // Card returns to staging outline and fades to opacity 0 for quiet construction read
    tl.to('#componentCard', {
      x: 125,
      y: 256,
      scaleX: 1,
      rotation: 0,
      opacity: 0,
      duration: 0.6,
      ease: 'power2.inOut',
    }, 11.2);
    tl.call(() => {
      gsap.set('#cardKeyTab', { x: 4 });
    }, [], 11.5);
    tl.to('#cardWaitOutline', { opacity: 0.75, duration: 0.25 }, 11.5);

    // Status chip returns to BUILD and REV 03
    tl.to('#statusChipBg', { fill: 'none', duration: 0.2 }, 11.2);
    tl.set('#statusTextPass', { opacity: 0 }, 11.2);
    tl.set('#statusTextBuild', { opacity: 1 }, 11.2);
    tl.set('#revText04', { opacity: 0 }, 11.2);
    tl.set('#revText03', { opacity: 1 }, 11.2);

    // Visor returns to neutral
    tl.set('#visorSmileSuccess', { opacity: 0 }, 11.4);
    tl.set('#visorSmileNeutral', { opacity: 1 }, 11.4);

    // Orbit glides back to initial position (62, 186)
    tl.to('#orbitRig', {
      x: 62,
      y: 186,
      duration: 0.7,
      ease: 'power2.inOut',
    }, 11.2);
    tl.to('#orbitLegGroupL', { rotation: 10, duration: 0.16, yoyo: true, repeat: 3 }, 11.2);
    tl.to('#orbitLegGroupR', { rotation: -10, duration: 0.16, yoyo: true, repeat: 3 }, 11.2);
    tl.set(['#orbitLegGroupL', '#orbitLegGroupR'], { rotation: 0 }, 11.85);
    tl.to('#orbitHeadGroup', { rotation: 0, y: 0, duration: 0.4 }, 11.5);

    // Camera resets to scale 1
    tl.to('#folioCameraStage', {
      scale: 1,
      duration: 0.5,
      ease: 'power1.inOut',
    }, 11.5);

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

    // Internal state/inspection hook for QA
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

    applySeekParam();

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

      window.addEventListener('popstate', applySeekParam);
    }

    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (typeof window !== 'undefined') {
        window.removeEventListener('popstate', applySeekParam);
      }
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
