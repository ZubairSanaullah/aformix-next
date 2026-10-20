'use client';

import { useState, useEffect, useCallback } from 'react';

/**
 * useDevPreview
 *
 * Development-only hook that allows toggling the NYMBO launch preview via:
 * - Keyboard shortcut: Ctrl + Alt + N (or Cmd + Alt + N on macOS)
 * - Explicit programmatic toggle function (for fallback UI button)
 *
 * Safety & Production Rules:
 * - Disabled completely in production builds (NODE_ENV === 'production').
 * - In production, listeners are never registered and preview remains permanently false.
 * - Ignores keypress events originating from inputs, textareas, selects, or contentEditable elements.
 * - Always cleans up event listeners on unmount.
 */
export function useDevPreview(): [boolean, () => void] {
  const isDev = process.env.NODE_ENV !== 'production';
  const [isPreviewActive, setIsPreviewActive] = useState(false);

  const togglePreview = useCallback(() => {
    if (!isDev) return;
    setIsPreviewActive((prev) => !prev);
  }, [isDev]);

  useEffect(() => {
    if (!isDev) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      // Ignore if user is focused inside a text entry element
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      // Check for (Ctrl or Cmd) + Alt + N
      const isModifierPressed = event.ctrlKey || event.metaKey;
      const isAltPressed = event.altKey;
      const isKeyN =
        event.key === 'n' ||
        event.key === 'N' ||
        event.code === 'KeyN';

      // Avoid triggering when Shift is pressed to not conflict with potential IDE/browser shortcuts
      if (isModifierPressed && isAltPressed && isKeyN && !event.shiftKey) {
        event.preventDefault();
        setIsPreviewActive((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDev]);

  return [isDev && isPreviewActive, togglePreview];
}
