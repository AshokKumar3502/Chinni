import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // 'base: "./"' is crucial for GitHub Pages to ensure assets are loaded relatively
  // instead of from the domain root.
  base: './',
});