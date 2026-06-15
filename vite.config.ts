import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages 项目站必须在子路径 /forSell/；本地未设置时用 ./
  base: process.env.VITE_BASE_URL || './',
})
