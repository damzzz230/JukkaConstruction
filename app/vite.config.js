/**
 * vite.config.js
 * Vite build configuration for the Jukka redesign.
 * Used by: npm run dev / build / preview
 */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Adds JSX transform and React Fast Refresh in dev
  plugins: [react()],
  build: {
    // Images are already optimised WebP files in public/img, so no extra
    // asset pipeline is needed. Raise the warning limit slightly because
    // GSAP + Framer Motion + React land in one small vendor chunk.
    chunkSizeWarningLimit: 600,
  },
});
