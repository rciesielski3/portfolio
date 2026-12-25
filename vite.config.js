import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { staticRoutes } from './vite.staticRoutes.js';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), staticRoutes(['contact'])],
  server: { port: 3000, open: false },
  preview: { port: 3000 },
  build: {
    // Keep the CRA output directory name: `npm run deploy` (gh-pages -d build) and docs rely on it.
    outDir: 'build',
    sourcemap: true,
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
    css: false,
  },
});
