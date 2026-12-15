/**
 * lenis.js
 * Holds the one Lenis instance the page uses, so components that need to
 * pause or drive scrolling (the quote sheet, anchor links) can reach it
 * without threading props through every section.
 * Set by: hooks/useLenis.js. Read by: components/quote/QuoteFlow.jsx
 */

/** @type {{ current: import('lenis').default | null }} */
export const lenisStore = { current: null };
