import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const page = (path: string) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  // Relative base so the build works from any path: https://mazsola739.github.io/mazsola739/ today,
  // or the root if the repo is ever renamed to mazsola739.github.io.
  base: './',
  plugins: [react(), tailwindcss()],
  // Keep the /*! credit note of main.tsx in the minified bundle (Vite drops legal comments by default).
  // Two pages: the portfolio, and the support page at support/ (the GitHub Sponsors tiers).
  build: {
    rolldownOptions: {
      input: { main: page('index.html'), support: page('support/index.html') },
      output: { comments: { legal: true } },
    },
  },
})
