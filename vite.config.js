import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base должен совпадать с именем репозитория при публикации на GitHub Pages
export default defineConfig({
  base: process.env.VITE_BASE ?? '/customer-cabinet/',
  plugins: [react(), tailwindcss()],
})
