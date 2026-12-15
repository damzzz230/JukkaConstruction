/**
 * gsap.js
 * Registers GSAP plugins once and re-exports them. Every other file imports
 * GSAP from here so ScrollTrigger is always registered before it's used.
 * Used in: hooks/useLenis.js, hooks/useScrollReveal.js, sections/BeforeAfter.jsx, sections/Owner.jsx
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
