import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),VitePWA({
    registerType : "autoUpdate",
    manifest :{
      name : "offline-todo",
      short_name : "todo-app",
      description : "this is sasta todo app",
      theme_color : "#fff",
      background_color : "#fff",
      icons: [
  {
    src: "/pwa-192.png",
    sizes: "192x192",
    type: "image/png",
    purpose: "any"
  },
   {
    src: "/pwa-512.png",
    sizes: "512x512",
    type: "image/png",
    purpose: "any",
  },
]
    }
  })],
})
