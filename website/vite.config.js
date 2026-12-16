import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Configure base path for GitHub Pages.
// In GitHub Actions, VITE_BASE_PATH is automatically set to /<repo-name>/.
// Locally or with `npm run deploy`, set VITE_BASE_PATH=/<REPO_NAME>/ or use './'.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: process.env.VITE_BASE_PATH || './',
})
