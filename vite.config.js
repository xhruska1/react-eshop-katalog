import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' = relativní cesty, aby web fungoval i na GitHub Pages v podsložce
export default defineConfig({
  plugins: [react()],
  base: './',
})
