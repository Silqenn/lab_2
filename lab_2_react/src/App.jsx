// #app · П2.6 → App — ГОЛОВНИЙ компонент: збирає сторінку з 8 компонентів-секцій.
// #компонент · П2.2 П2.7 → компонент = функція, яка повертає шматок інтерфейсу (JSX).
// Розбиваємо на компоненти, щоб кожна частина була окремо: легше читати, міняти й перевикористати.
// #import → імпортуємо кожен компонент з папки components
// #useState #useEffect · ЛР4 → хуки для теми
import { useState, useEffect } from 'react'
import Header from './components/Header'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Skills from './components/Skills'
import Contacts from './components/Contacts'
import Footer from './components/Footer'
import Reviews from './components/Reviews'
import ContactForm from './components/ContactForm'

// #дані #props · П2.5 → дані винесені в масиви ОКРЕМО від розмітки.
// App передає їх у компоненти через props, а ті самі будують список (див. Projects.jsx і Skills.jsx).
// Щоб додати новий проєкт, достатньо дописати один рядок сюди — розмітку не чіпаємо
const proyekty = [
  { nazva: 'Studio P', url: 'https://studio-p.com.ua', opys: 'сайт салону краси з онлайн-записом і власна CRM для клієнток, записів і продажів.' },
  { nazva: 'Sushi Che', url: 'https://sushi-che.vercel.app', opys: 'меню доставки суші з кошиком, адмінкою і замовленнями в Telegram-бот, Чернівці.' },
  { nazva: 'OlyLife', url: 'https://veniamin-olylife.vercel.app', opys: 'тримовний сайт (українська, англійська, російська) з адмінкою і Telegram-ботом.' },
  { nazva: 'ЛЬВІВЕНЕРГО', url: 'https://lvivenergo-prototyp.vercel.app', opys: 'прототип сайту на 21 сторінку для компанії з електромонтажу та електролабораторії.' },
  { nazva: 'KMET Group', url: 'https://kmet.com.ua', opys: 'демонтаж будівель, Львів. Адмінка, CRM і чат-бот для заявок.' },
  { nazva: 'AXONON', url: 'https://axononlabs.com', opys: 'інтернет-магазин функціональних добавок, Маямі, США.' },
  { nazva: 'NEUROPOETICA', url: 'https://neuropoetics.com/en/', opys: 'сайт авторського методу психолога з онлайн-записом, США.' },
  { nazva: 'ДЕВОЛТЕКС', url: 'https://devolteks.com', opys: 'двомовний сайт швейного виробництва, Самбір.' },
  { nazva: 'Електромонтаж Львів', url: 'https://elektryk-lviv.com.ua', opys: 'калькулятор вартості й заявки в Telegram.' },
]

const navychky = [
  'HTML, CSS, JavaScript',
  'Astro, Tailwind CSS, React (базово)',
  'Git, GitHub, Vercel',
  'SEO і швидкість завантаження сайтів',
  "Основи кібербезпеки та комп'ютерних мереж",
  'Python',
]

function App() {
  // #тема · ЛР4-Ч2-З4 → стан theme: 'light' або 'dark'. Початково 'light', далі ефект перевірить час
  const [theme, setTheme] = useState('light')

  // #useEffect #Date → при першому завантаженні (залежності []) дивимось на поточну годину.
  // З 07:00 до 21:00 — світла тема, решта — темна
  useEffect(() => {
    const godyna = new Date().getHours()
    setTheme(godyna >= 7 && godyna < 21 ? 'light' : 'dark')
  }, [])

  // Ручне перемикання: функціональне оновлення — береться попереднє значення стану
  const pereklyuchytyTemu = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))

  // #jsx · П2.3 → return повертає JSX: схоже на HTML, але це JavaScript.
  // JSX може повернути лише ОДИН кореневий елемент — тому все загорнуто в <div>
  return (
    // #tailwind · ЛР3-Т1 → min-h-screen — висота не менше екрана, bg-stone-100 — світлий фон,
    // text-slate-800 — колір тексту для всіх вкладених елементів (успадковується)
    // #тема → клас dark на головній обгортці вмикає всі dark:-варіанти Tailwind (див. index.css)
    <div className={`${theme === 'dark' ? 'dark' : ''} min-h-screen bg-stone-100 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-200`}>
      {/* #props · П2.5 → props — «параметри» компонента, як атрибути в HTML.
          Header отримує ім'я, посаду й назву студії і сам їх виводить */}
      <Header imya="Денис Одинчак" posada="Розробник сайтів, засновник вебстудії" studiya="ODYN" theme={theme} onTheme={pereklyuchytyTemu} />
      {/* #grid · ЛР3-Т1 → grid + md:grid-cols-2: на телефоні одна колонка, з ширини 768px (md:) — дві.
          mx-auto max-w-5xl — блок по центру з обмеженою шириною */}
      <main className="mx-auto grid max-w-5xl gap-6 px-5 py-10 md:grid-cols-2">
        <About />
        <Experience />
        {/* #props → {proyekty} у фігурних дужках — передаємо JS-змінну (масив), а не текст */}
        <Projects proyekty={proyekty} />
        <Education />
        <Skills navychky={navychky} />
        <Reviews />
        <Contacts />
      </main>
      <Footer imya="Денис Одинчак" />
      {/* модальне вікно саме вирішує, коли з'явитись (через 1 хвилину) */}
      <ContactForm />
    </div>
  )
}

// #export → export default робить компонент доступним для import в інших файлах (main.jsx)
export default App
