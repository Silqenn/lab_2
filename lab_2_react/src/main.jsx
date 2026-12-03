// ЛР2, частина 2 — резюме на React. Підказки для захисту — хештеги, Ctrl+F → #хештег.
// «П2.6» = питання 6 частини 2 у шпаргалці.

// #main · П2.6 → main.jsx — ТОЧКА ВХОДУ: перший JS-файл, який запускає index.html
// (<script type="module" src="/src/main.jsx">).
// #import → import підтягує код з інших файлів і бібліотек
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
// #import-tailwind · ЛР3-Т3 → підключаємо index.css з @import "tailwindcss" для всього застосунку
import './index.css'

// #main → знаходимо в index.html порожній <div id="root"> і «вмонтовуємо» в нього App.
// Усе резюме далі малює React, а не HTML-файл.
// #strictmode → StrictMode — режим перевірок під час розробки: підсвічує помилки в консолі,
// на сайт для користувача не впливає
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
