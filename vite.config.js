import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'   // ← បន្ថែម

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),                            // ← បន្ថែម
  ],
})