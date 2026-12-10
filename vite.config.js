import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const { SPUR_PREVIEW_HOST } = loadEnv(mode, process.cwd(), 'SPUR_PREVIEW_HOST')

  return {
    plugins: [react(), tailwindcss()],
    server: {
      allowedHosts: SPUR_PREVIEW_HOST ? [SPUR_PREVIEW_HOST] : [],
    },
  }
})
