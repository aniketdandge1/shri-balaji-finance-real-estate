import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/shri-balaji-finance-real-estate/' : '/',
  plugins: [react(), tailwindcss()],
}))
