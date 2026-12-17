// ЛР4, частина 2, завдання 1 — системна інформація у футері.
// Підказки для захисту — хештеги, Ctrl+F → #хештег. «Q» = питання для самоконтролю (React).
// #useState #useEffect #localStorage
import { useState, useEffect } from 'react'

// #динаміка · П2.9 → рік рахує JavaScript, а не вписаний руками
const rik = new Date().getFullYear()

// #props → ім'я приходить від App
function Footer({ imya }) {
  // #useState · ЛР4-Q3 → стан = дані, від яких залежить, що намальовано.
  // info — масив пар [ключ, значення] з localStorage. Початково порожній.
  // Коли викличемо setInfo(...), React ПЕРЕМАЛЮЄ компонент з новими даними.
  // Звичайна змінна так не вміє: її зміна не перемальовує екран
  const [info, setInfo] = useState([])

  // #useEffect · ЛР4-Q1 → побічний ефект: робота ЗА МЕЖАМИ малювання (браузерні API, мережа).
  // Виконується ПІСЛЯ того, як компонент з'явився на екрані
  useEffect(() => {
    // 1) зчитуємо дані браузера й кладемо в localStorage (він зберігає лише рядки)
    localStorage.setItem('userAgent', navigator.userAgent)
    localStorage.setItem('platform', navigator.platform)

    // 2) зчитуємо назад з localStorage — у футері показуємо саме збережене
    const zapysy = []
    for (let i = 0; i < localStorage.length; i++) {
      const kluch = localStorage.key(i)
      zapysy.push([kluch, localStorage.getItem(kluch)])
    }
    setInfo(zapysy)
    // #dependency-array · ЛР4-Q2 → [] — порожній масив залежностей: ефект виконається
    // ОДИН раз, коли компонент змонтувався (з'явився). Без масиву — після кожного рендеру,
    // а ми ще й викликаємо setInfo (= новий рендер) → вийшов би нескінченний цикл
  }, [])

  return (
    <footer className="bg-slate-900 py-6 text-center text-sm text-slate-400">
      <p>
        &copy; {rik} {imya}, вебстудія ODYN · Опубліковано на Vercel
      </p>
      {/* #map · П2.8 → .map() перетворює масив на список елементів;
          key — унікальна мітка, за якою React відрізняє елементи списку */}
      <dl className="mx-auto mt-4 grid max-w-3xl grid-cols-[max-content_1fr] gap-x-4 gap-y-1 px-4 text-left text-xs">
        {info.map(([kluch, znachennya]) => (
          // Fragment (<>…</>) — «невидима» обгортка: dt і dd мають стати прямими дітьми dl
          <FragmentRyadok key={kluch} kluch={kluch} znachennya={znachennya} />
        ))}
      </dl>
    </footer>
  )
}

// Один рядок «ключ — значення»: dt (термін) + dd (його значення)
function FragmentRyadok({ kluch, znachennya }) {
  return (
    <>
      <dt className="text-lime-300">{kluch}</dt>
      <dd className="break-words">{znachennya}</dd>
    </>
  )
}

export default Footer
