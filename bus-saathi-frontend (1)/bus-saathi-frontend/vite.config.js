import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dev server runs on 5173 (already allowed by the backend's CorsConfig).
// /api calls are proxied to RedBus (port 9090), so the session cookie
// works without any CORS / SameSite trouble.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': { target: 'http://localhost:9090', changeOrigin: true },
    },
  },
})
