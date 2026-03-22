import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      // Cualquier petición que empiece con /api...
      '/api': {
        // ...se enviará a tu backend local
        target: 'http://localhost:3000',
        changeOrigin: true,
        // Y le quitamos el "/api" igual que hace Nginx
        rewrite: (path) => path.replace(/^\/api/, ''),
      }
    }
  }
})
