import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// GitHub Pages 프로젝트 사이트 경로: https://taepi04.github.io/sleep-companion-uxui/
export default defineConfig({
  base: '/sleep-companion-uxui/',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 800,
  },
})
