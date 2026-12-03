import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Tudo que começar com /api é repassado para a API Spring Boot.
const proxyDaApi = {
  '/api': 'http://localhost:8080',
}

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // O @ vai apontar para a pasta src/
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  server: { proxy: proxyDaApi },
  preview: { proxy: proxyDaApi },
})