import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'
import { seoPlugin, siteBase } from './build/seo'
import { cvPlugin } from './build/cv'

export default defineConfig({
  plugins: [react(), tailwindcss(), seoPlugin(), cvPlugin()],
  resolve: { alias: { '@': resolve(process.cwd(), 'src') } },
  base: siteBase,
  build: { outDir: 'dist', emptyOutDir: true },
})
