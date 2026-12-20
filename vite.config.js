import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // The three.js 3D scene is large but is lazy-loaded after the page renders.
    chunkSizeWarningLimit: 1200,
  },
})
