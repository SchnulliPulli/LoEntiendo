import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' => funktioniert auf GitHub Pages und lokal (HashRouter)
export default defineConfig({
  base: './',
  plugins: [react()],
  test: { environment: 'node', include: ['src/**/*.test.ts'] },
});
