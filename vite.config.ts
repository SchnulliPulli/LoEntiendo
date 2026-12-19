import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' => funktioniert auf GitHub Pages und lokal (HashRouter)
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      // React & Router ändern sich selten → eigener Block bleibt bei App-Updates im Cache
      output: { manualChunks: (id: string) => (/node_modules\/(react|react-dom|react-router|react-router-dom|@remix-run|scheduler)\//.test(id) ? 'vendor' : undefined) },
    },
  },
  test: { environment: 'node', include: ['src/**/*.test.ts'] },
});
