
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  server: {
    allowedHosts: [
      'abridge-dweller-commuting.ngrok-free.dev'
    ]
  }
})
