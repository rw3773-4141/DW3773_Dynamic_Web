import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Database writes must not reload the page and hide a broken reducer.
    watch: {ignored: ['**/db.json']},
  },
})
