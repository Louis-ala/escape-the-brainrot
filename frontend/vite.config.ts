import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// En dev, /api est relayé vers FastAPI : le front et l'API partagent la même
// origine, pas besoin de CORS. API_URL est fourni par docker-compose.
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    proxy: {
      '/api': process.env.API_URL ?? 'http://localhost:8000',
    },
  },
})
