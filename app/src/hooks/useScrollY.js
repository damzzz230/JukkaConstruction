/**
 * useScrollY.js
 * Calls a handler with the current scroll position on every scroll, and
 * once on mount. Works with Lenis too, because Lenis moves the real window
 * scroll position, so native scroll events still fire.
 * Used in: layout/Nav.jsx, layout/StickyBar.jsx, layout/CookieBanner.jsx
 */
import { useEffect, useRef } from 'react';

/**
 * @param {(y: number) => void} handler - receives window.scrollY
 * @returns {void}
 */
export function useScrollY(handler) {
  // Keep the latest handler in a ref so the listener is only added once
  const saved = useRef(handler);
  saved.current = handler;

  useEffect(() => {
    const onScroll = () => saved.current(window.scrollY);
    onScroll();
    // Passive listener so scrolling is never blocked; removed on unmount
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
}
