import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // GitHub Pages 배포 시에는 BASE_PATH=/todolog/ 로 빌드한다 (.github/workflows/deploy.yml)
  base: process.env.BASE_PATH || '/',
});
