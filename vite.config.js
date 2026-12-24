import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Static build: `npm run build` outputs plain HTML/CSS/JS into dist/.
// That folder is rsynced to GoDaddy (public_html) by the deploy workflow.
// Relative base so the site also works from a subfolder / test path.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: { outDir: 'dist' },
})
