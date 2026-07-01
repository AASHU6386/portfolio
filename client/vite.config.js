import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/contact': 'http://localhost:3000',
      '/messages': 'http://localhost:3000',
      '/resume.txt': 'http://localhost:3000',
      '/assets': 'http://localhost:3000',
    },
  },
});
