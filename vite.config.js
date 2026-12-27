import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Every page is a real HTML file, so direct links work on GitHub Pages
// without a router or a 404 workaround.
export default defineConfig({
  plugins: [react()],
  build: {
    // GitHub Pages publishes this folder from master.
    outDir: 'docs',
    assetsDir: 'static',
    emptyOutDir: true,
    rolldownOptions: {
      input: ['index.html', 'impressum.html', 'privacypolicy.html'],
    },
  },
})
