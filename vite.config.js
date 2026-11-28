import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * GitHub Pages Base Path Configuration
 * ------------------------------------
 * For a GitHub Pages *project site* (e.g. https://<username>.github.io/erudite2k27/),
 * `base` MUST match the repository name with leading and trailing slashes: '/erudite2k27/'.
 *
 * If you rename the GitHub repository, update `REPO_BASE_PATH` below.
 * If you later connect a custom root domain (e.g. https://erudite2k27.com),
 * change `REPO_BASE_PATH` to '/' (or set VITE_BASE_PATH=/ in your workflow).
 */
const REPO_BASE_PATH = '/erudite2k27/';

export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || REPO_BASE_PATH,
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'three-vendor': ['three'],
        },
      },
    },
  },
});
