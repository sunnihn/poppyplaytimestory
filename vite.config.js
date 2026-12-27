import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Mode biasa  : build untuk Vercel (dist/).
// Mode standalone: satu file HTML, gambar dan font ikut tertanam (dist-standalone/).
export default defineConfig(({ mode }) => {
  const standalone = mode === 'standalone'
  return {
    plugins: [react(), tailwindcss(), standalone && viteSingleFile()].filter(Boolean),
    build: {
      outDir: standalone ? 'dist-standalone' : 'dist',
      assetsInlineLimit: standalone ? 100_000_000 : 4096,
    },
  }
})
