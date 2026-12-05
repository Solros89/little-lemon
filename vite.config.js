import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
  // Inställningar för enhetstester (Vitest fungerar som Jest: describe, test, expect)
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
    // Täckningsrapport: npm run coverage
    coverage: {
      provider: 'v8',
      include: ['src/validation.js', 'src/api.js', 'src/components/BookingForm.jsx', 'src/components/Main.jsx'],
      reporter: ['text', 'html'],
    },
  },
});
