// free signals: https://194-242-56-10.sslip.io/m/gh
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  root: 'web',
  plugins: [react()],
  build: { outDir: '../dist/web', emptyOutDir: true },
  // `pnpm start` serves the API on 8797
  server: { proxy: { '/api': 'http://127.0.0.1:8797' } },
});
