import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * `BASE_PATH` lets GitHub Actions build for a repository subpath, e.g.
 * BASE_PATH=/forecast-adoption-hub/ npm run build
 * Locally (and for user/organisation root pages) it defaults to '/'.
 */
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
