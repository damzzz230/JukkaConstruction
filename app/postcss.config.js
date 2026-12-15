/**
 * postcss.config.js
 * PostCSS pipeline: Tailwind generates the utility classes, then
 * Autoprefixer adds vendor prefixes (for example -webkit-mask on the budget ruler).
 */
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
