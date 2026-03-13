import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Change 'archive-zero' to your actual GitHub repo name
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  }
})
