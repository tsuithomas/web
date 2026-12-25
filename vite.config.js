import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configured for GitHub Pages at https://tsuithomas.github.io/web/
export default defineConfig({
  plugins: [react()],
  base: '/web/',
});
