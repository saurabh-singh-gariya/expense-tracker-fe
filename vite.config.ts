import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0', // Allow access from outside container
    port: 5173,
    watch: {
      usePolling: true, // Enable polling for file watching in Docker
    },
    hmr: {
      clientPort: 5173, // HMR client port (same as server port)
    },
  },
})
