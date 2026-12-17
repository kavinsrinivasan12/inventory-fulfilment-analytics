import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Deployed on Vercel at the domain root, so the base path is "/".
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
})
