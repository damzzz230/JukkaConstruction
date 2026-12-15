/**
 * tailwind.config.js
 * Maps the brand tokens in src/styles/tokens.css onto Tailwind theme keys,
 * so classes like `bg-navy`, `text-mute` or `font-display` always read the
 * same CSS variables as the hand-written component styles.
 */

/** @type {import('tailwindcss').Config} */
export default {
  // Files Tailwind scans for class names. Anything outside these is purged.
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    // Screens copy the original site's max-width breakpoints exactly.
    // `to860:` means "860px wide and below", the same as @media(max-width:860px).
    // Tailwind's own max-* variants are exclusive (width < N), which would be
    // 1px off at every edge, so raw media queries are used instead.
    // Order matters: wider first, so the narrower rule wins when both match.
    screens: {
      from861: { raw: '(min-width: 861px)' },
      to960: { raw: '(max-width: 960px)' },
      to900: { raw: '(max-width: 900px)' },
      to860: { raw: '(max-width: 860px)' },
      to760: { raw: '(max-width: 760px)' },
      to700: { raw: '(max-width: 700px)' },
      to640: { raw: '(max-width: 640px)' },
      to560: { raw: '(max-width: 560px)' },
      to420: { raw: '(max-width: 420px)' },
    },
    extend: {
      colors: {
        navy: 'var(--navy)',
        ink: 'var(--ink)',
        gold: { DEFAULT: 'var(--gold)', light: 'var(--gold2)', deep: 'var(--gold-deep)' },
        paper: 'var(--paper)',
        line: 'var(--line)',
        mute: 'var(--mute)',
        mist: 'var(--mist)',
        'demo-text': 'var(--demo-text)',
        'hero-text': 'var(--hero-text)',
        'proof-text': 'var(--proof-text)',
        'caption-text': 'var(--caption-text)',
        'trust-text': 'var(--trust-text)',
        'final-text': 'var(--final-text)',
      },
      fontFamily: {
        // Headings, buttons and numbers
        display: ['Poppins', 'system-ui', 'sans-serif'],
        // Body copy
        body: ['"Open Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        r: 'var(--r)',
      },
      maxWidth: {
        // The original .wrap width
        wrap: '1240px',
      },
      transitionTimingFunction: {
        soft: 'var(--ease)',
        spring: 'var(--spring)',
      },
    },
  },
  plugins: [],
};
