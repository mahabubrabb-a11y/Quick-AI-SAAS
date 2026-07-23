import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    dedupe: ['react', 'react-dom'] // 👈 এটি নিশ্চিত করবে ডুপ্লিকেট রিয়্যাক্ট যেন লোড না হয়
  }
})
