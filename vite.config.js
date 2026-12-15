import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Relative paths: the built site works at a domain root and in a GitHub Pages subfolder.
  base: './',
  plugins: [react()],
  server: { host: '127.0.0.1', port: 5173 },
})
