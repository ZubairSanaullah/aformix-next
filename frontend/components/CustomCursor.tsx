'use client';

import React, { useEffect, useRef } from 'react';

/**
 * CustomCursor
 * Follower blob that inverts text and background colors via `mix-blend-mode: difference`.
 * Automatically hides over `#hero`, `#blog-hero`, or any section with `[data-cursor-hidden="true"]`.
 * Disabled on touch/mobile devices and when prefers-reduced-motion is enabled.
 */
export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only enable on devices with fine pointer (mouse/trackpad), not touchscreens
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!hasFinePointer || prefersReducedMotion) {
      return;
    }

    const cursor = cursorRef.current;
    if (!cursor) return;

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let currentScale = 0;
    let targetScale = 0;
    let targetOpacity = 0;
    let currentOpacity = 0;
    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      const target = e.target as HTMLElement | null;
      if (target) {
        const inHeroSection = Boolean(
          target.closest('#hero') ||
          target.closest('#blog-hero') ||
          target.closest('[data-cursor-hidden="true"]')
        );

        if (inHeroSection) {
          targetOpacity = 0;
          targetScale = 0;
        } else {
          targetOpacity = 1;
          const isInteractive = Boolean(
            target.closest('a, button, input, textarea, select, [role="button"]')
          );
          targetScale = isInteractive ? 1.7 : 1;
        }
      }
    };

    const handleMouseLeave = () => {
      targetOpacity = 0;
      targetScale = 0;
    };

    const handleMouseEnter = () => {
      targetOpacity = 1;
      targetScale = 1;
    };

    // Smooth lerp loop (60fps/120fps smooth follower)
    const render = () => {
      currentX += (mouseX - currentX) * 0.22;
      currentY += (mouseY - currentY) * 0.22;
      currentScale += (targetScale - currentScale) * 0.18;
      currentOpacity += (targetOpacity - currentOpacity) * 0.18;

      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${currentScale.toFixed(3)})`;
      cursor.style.opacity = currentOpacity.toFixed(3);

      animationFrameId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="custom-cursor-blob pointer-events-none fixed top-0 left-0 z-[99999] w-7 h-7 rounded-full will-change-transform"
        style={{
          opacity: 0,
          transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%) scale(0)',
          backgroundColor: '#FFFFFF',
          mixBlendMode: 'difference',
        }}
      />

      <style jsx global>{`
        /* Hide custom cursor blob on touchscreen devices */
        @media (pointer: coarse), (hover: none) {
          .custom-cursor-blob {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
