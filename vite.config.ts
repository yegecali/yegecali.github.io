import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import { seoPlugin, siteBase } from './build/seo'
import { cvPlugin } from './build/cv'

export default defineConfig({
  plugins: [react(), tailwindcss(), seoPlugin(), cvPlugin()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  base: siteBase,
  build: { outDir: 'dist', emptyOutDir: true },
})
