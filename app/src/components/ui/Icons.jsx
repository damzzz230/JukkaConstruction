/**
 * Icons.jsx
 * The handful of line icons the site uses, drawn as inline SVG so they take
 * the current text colour. Sizes come from the surrounding CSS.
 * Used across sections, layout and the quote flow.
 */

/** Shared SVG props: decorative, stroked line icon. */
const line = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'aria-hidden': true };

/** Tick used in lists, option cards and the comparison table. */
export const CheckIcon = () => (
  <svg {...line} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

/** Small cross for the "usual experience" column. */
export const CrossIcon = () => (
  <svg {...line} strokeWidth="2" strokeLinecap="round">
    <path d="M7 7l10 10M17 7L7 17" />
  </svg>
);

/** Right arrow on calls to action. */
export const ArrowIcon = () => (
  <svg {...line} strokeWidth="2">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/** Filled star for review ratings. */
export const StarIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z" />
  </svg>
);

/** Phone handset for call links. */
export const PhoneIcon = () => (
  <svg {...line} strokeWidth="1.8">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </svg>
);

/** Chevrons for the gallery arrows. */
export const ChevronLeft = () => (
  <svg {...line} strokeWidth="2">
    <path d="M15 6l-6 6 6 6" />
  </svg>
);
export const ChevronRight = () => (
  <svg {...line} strokeWidth="2">
    <path d="M9 6l6 6-6 6" />
  </svg>
);

/** Double arrow on the before/after handle. */
export const DragIcon = () => (
  <svg {...line} strokeWidth="2">
    <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
  </svg>
);

/** Close button cross in the quote sheet. */
export const CloseIcon = () => (
  <svg {...line} strokeWidth="2">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
