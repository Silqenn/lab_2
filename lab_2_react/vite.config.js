import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// #tailwind-vite · ЛР3-Т2 → офіційний плагін Tailwind 4 для Vite.
// Раніше (Tailwind 3) треба було ще postcss.config.js і tailwind.config.js з переліком файлів.
// Тепер один плагін: сам знаходить класи у файлах проєкту, нічого налаштовувати не треба
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
