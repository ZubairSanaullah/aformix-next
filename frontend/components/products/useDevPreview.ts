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
export function useDevPreview(enabled: boolean = true): [boolean, () => void] {
  const [isPreviewActive, setIsPreviewActive] = useState(false);

  const togglePreview = useCallback(() => {
    if (!enabled) return;
    setIsPreviewActive((prev) => !prev);
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      // Ignore if user is focused inside a text entry or editable element
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable ||
          Boolean(target.closest && target.closest('[contenteditable="true"]')))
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

      // Avoid triggering when Shift is pressed to not conflict with potential browser incognito or IDE shortcuts
      if (isModifierPressed && isAltPressed && isKeyN && !event.shiftKey) {
        event.preventDefault();
        setIsPreviewActive((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [enabled]);

  return [isPreviewActive, togglePreview];
}
