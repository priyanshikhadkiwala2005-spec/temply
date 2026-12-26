import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// /business -> business.html (dev + preview), so the showcase page has a clean URL.
const businessRoute = () => {
  const rewrite = (req, _res, next) => {
    if (req.url && /^\/business\/?(\?.*)?$/.test(req.url)) req.url = '/business.html'
    next()
  }
  return {
    name: 'business-route',
    configureServer(s) {
      s.middlewares.use(rewrite)
    },
    configurePreviewServer(s) {
      s.middlewares.use(rewrite)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    businessRoute(),
  ],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        business: resolve(import.meta.dirname, 'business.html'),
      },
    },
  },
})
