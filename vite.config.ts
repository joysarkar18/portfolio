import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // The 3D hand (three.js) is its own lazily loaded chunk of ~600 kB
    // (~160 kB gzipped); it doesn't block first paint.
    chunkSizeWarningLimit: 700,
  },
});
