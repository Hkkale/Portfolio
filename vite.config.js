import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    // Split heavy vendor libraries into their own chunks for better caching.
    // Vite 8 (Rolldown) expects manualChunks as a function.
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (id.includes('framer-motion') || id.includes('/motion/')) return 'motion'
          if (id.includes('gsap')) return 'gsap'
          if (id.includes('lenis')) return 'smooth'
          if (id.includes('react-icons')) return 'icons'
          if (id.includes('react-router')) return 'react'
          if (id.includes('react-dom') || id.includes('/react/')) return 'react'
          return undefined
        },
      },
    },
  },
})
