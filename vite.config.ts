import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Relative base lets the build work under any GitHub Pages repo path.
export default defineConfig({
  base: './',
  plugins: [react()],
})
