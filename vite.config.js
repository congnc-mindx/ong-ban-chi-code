import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
    base: '/ong-ban-chi-code',
  server: {
    open: true,
  },
});
