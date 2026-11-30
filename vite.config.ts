import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
  },
  css: {
    preprocessorOptions: {
      // The .scss files use `@import`, which Sass has deprecated in favour of `@use`.
      scss: { silenceDeprecations: ['import'] },
    },
  },
  build: {
    outDir: 'build',
  },
});
