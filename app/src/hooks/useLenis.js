/**
 * useLenis.js
 * Sets up Lenis smooth scrolling for the whole page and keeps GSAP
 * ScrollTrigger in step with it. Also routes in-page anchor links (#services,
 * #work …) through Lenis. Lenis reads the 80px `scroll-padding-top` set on
 * <html> in index.css, so headings never hide under the fixed nav, the same
 * as the original's native smooth scroll.
 * Used in: App.jsx
 */
import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { lenisStore } from '../lib/lenis';
import { prefersReducedMotion } from '../lib/motion';

/**
 * Starts Lenis on mount and tears it down on unmount.
 * Skips smooth scrolling entirely when the visitor prefers reduced motion;
 * the browser's own anchor jump plus `scroll-padding-top` then takes over.
 * @returns {void}
 */
export function useLenis() {
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const lenis = new Lenis();
    lenisStore.current = lenis;

    // Lenis ↔ ScrollTrigger sync: every Lenis scroll tells ScrollTrigger to
    // re-check its triggers, and GSAP's ticker drives Lenis so both update in
    // the same animation frame (no one-frame lag between scroll and reveals).
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000); // GSAP ticks in seconds, Lenis wants ms
    gsap.ticker.add(tick);
    // Without this GSAP "catches up" after a dropped frame, which makes the
    // smooth scroll jump.
    gsap.ticker.lagSmoothing(0);

    // In-page links: let Lenis do the scrolling (it applies scroll-padding-top itself).
    // Skip "#" demo links and any click a component already handled
    // (for example the footer "Get a quote" link opens the quote sheet).
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
      const a = e.target.closest?.('a[href^="#"]');
      const id = a?.getAttribute('href');
      if (!id || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target);
    };
    document.addEventListener('click', onClick);

    // Cleanup removes the click handler and ticker callback and destroys
    // Lenis, so StrictMode's double mount doesn't leave two instances running.
    return () => {
      document.removeEventListener('click', onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisStore.current = null;
    };
  }, []);
}
