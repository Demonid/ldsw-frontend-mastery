import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          recharts: ['recharts'],
          'framer-motion': ['framer-motion'],
          'study-guides': [
            './src/data/studyGuidesPhase12.ts',
            './src/data/studyGuidesPhase34.ts',
            './src/data/studyGuidesPhase56.ts',
          ],
        },
      },
    },
  },
});
