'use client';

import React, { useEffect, useRef } from 'react';

/**
 * Elements where the custom cursor follower should be hidden (scale: 0, opacity: 0):
 * - Nav links & Navbar controls
 * - Footer links & buttons
 * - Cards (Portfolio, Products, Services, Resources, Blog, etc.)
 * - Buttons & CTAs
 * - Hero sections & manual opt-outs
 * - Interactive form inputs & floating widgets
 */
const HIDE_CURSOR_SELECTOR = [
  // Hero sections & manual opt-outs
  '#hero',
  '#blog-hero',
  '[data-cursor-hidden="true"]',
  '[data-product-logo]',
  '.cursor-hidden',
  '.product-logo',
  'img',
  'picture',

  // Navlinks & Navbar (header, nav, nav-link, cta, toggle buttons)
  'header',
  'nav',
  '.nav-link',
  '.nav-cta-ways-to-work',
  '[role="navigation"]',

  // Footerlinks (footer links, social links, buttons)
  'footer a',
  '.footer-link',
  'footer button',
  'footer [role="button"]',

  // Cards (portfolio, products, blog, services, resources, etc.)
  'article',
  '[class*="card"]',
  '[class*="Card"]',
  '[data-card]',
  '[role="article"]',

  // Buttons & CTAs
  'button',
  '[role="button"]',
  '[class*="btn"]',
  '[class*="button"]',
  'input[type="button"]',
  'input[type="submit"]',
  'input[type="reset"]',

  // Links & interactive controls
  'a',
  'input',
  'textarea',
  'select',
  'option',
  'label',

  // Floating widgets
  '.cookie-consent-wrapper',
  '.cookie-consent-card',
  'a[href*="wa.me"]',
].join(', ');

/**
 * CustomCursor
 * Follower blob that inverts text and background colors via `mix-blend-mode: difference`.
 * Automatically hides over navlinks, footerlinks, cards, buttons, and form inputs.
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
    let isInitialized = false;
    let animationFrameId: number;

    const checkTarget = (target: Element | null) => {
      if (!target) return;
      const shouldHide = Boolean(target.closest(HIDE_CURSOR_SELECTOR));
      if (shouldHide) {
        targetOpacity = 0;
        targetScale = 0;
      } else {
        targetOpacity = 1;
        targetScale = 1;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isInitialized) {
        currentX = mouseX;
        currentY = mouseY;
        isInitialized = true;
      }

      const target = (e.target instanceof Element ? e.target : (e.target as Node)?.parentElement) as Element | null;
      checkTarget(target);
    };

    const handleMouseLeave = () => {
      targetOpacity = 0;
      targetScale = 0;
    };

    const handleMouseEnter = (e: MouseEvent) => {
      handleMouseMove(e);
    };

    const handleScroll = () => {
      if (mouseX < 0 || mouseY < 0) return;
      const el = document.elementFromPoint(mouseX, mouseY);
      if (el) {
        checkTarget(el);
      }
    };

    // Smooth lerp loop (60fps/120fps smooth follower)
    const render = () => {
      currentX += (mouseX - currentX) * 0.22;
      currentY += (mouseY - currentY) * 0.22;

      // Snappy fade-out when entering hidden elements; smooth blossoming when re-entering text
      const scaleLerp = targetScale === 0 ? 0.35 : 0.2;
      const opacityLerp = targetOpacity === 0 ? 0.35 : 0.2;

      currentScale += (targetScale - currentScale) * scaleLerp;
      currentOpacity += (targetOpacity - currentOpacity) * opacityLerp;

      if (currentOpacity < 0.005) {
        cursor.style.opacity = '0';
      } else {
        cursor.style.opacity = currentOpacity.toFixed(3);
      }

      cursor.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0) translate(-50%, -50%) scale(${currentScale.toFixed(3)})`;

      animationFrameId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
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
