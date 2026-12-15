/**
 * motion.js
 * Motion tokens shared by the GSAP code. Values match the timings in the
 * original site so the React build moves the same way.
 * Used in: hooks/useScrollReveal.js, sections/BeforeAfter.jsx, sections/Owner.jsx, layout/Toasts.jsx
 */

/**
 * True when the visitor has asked the OS for reduced motion.
 * Read once at load, like the original script did.
 * @returns {boolean}
 */
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Durations in seconds. */
export const duration = {
  countUp: 1.2, // "20+ years" number
  nudge: 1.4, // before/after handle wiggle
  nudgeDelay: 0.5, // pause before the wiggle so the eye lands first
  slide: 6, // hero photo on screen
};

/** Easings. */
export const ease = {
  // 1 - (1 - p)^3, the cubic ease-out the original count-up used
  countUp: 'power2.out',
};

/**
 * ScrollTrigger start positions. These reproduce the original
 * IntersectionObserver thresholds:
 * - reveal: 15% of the element visible above a line 8% up from the bottom
 * - sixty: 60% of the element visible
 */
export const triggerStart = {
  reveal: '15% 92%',
  sixty: '60% bottom',
};

/** Toast spring, close to the original cubic-bezier(.34,1.4,.5,1) over 0.35s. */
export const toastSpring = { type: 'spring', stiffness: 420, damping: 26, mass: 0.8 };
