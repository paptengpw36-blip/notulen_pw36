
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // Memastikan path relatif agar bisa jalan di username.github.io/repo-name/
  build: {
    outDir: 'dist',
  }
});
