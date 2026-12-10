// ЛР4, частина 2, завдання 2 — відгуки з сервера.
// #useState #useEffect #fetch #map
import { useState, useEffect } from 'react'

// Номер варіанта = номер у журналі групи
const VARIANT = 19

function Reviews() {
  // Три стани: список коментарів, «йде завантаження», текст помилки
  const [komentari, setKomentari] = useState([])
  const [zavantazhennya, setZavantazhennya] = useState(true)
  const [pomylka, setPomylka] = useState('')

  // #useEffect #fetch · ЛР4-Q1 → запит на сервер — побічний ефект, тому він в useEffect.
  // Якби fetch стояв просто в тілі компонента, він виконувався б при КОЖНОМУ рендері,
  // а setKomentari викликає новий рендер → нескінченні запити
  useEffect(() => {
    // useEffect не може бути async-функцією, тому всередині оголошуємо окрему async-функцію
    async function zavantazhyty() {
      try {
        const vidpovid = await fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`)
        if (!vidpovid.ok) throw new Error('Сервер відповів зі статусом ' + vidpovid.status)
        // setKomentari кладе масив у стан → React перемальовує компонент зі списком
        setKomentari(await vidpovid.json())
      } catch (e) {
        setPomylka(e.message)
      } finally {
        setZavantazhennya(false) // і при успіху, і при помилці «Завантажую» зникає
      }
    }
    zavantazhyty()
    // #dependency-array · ЛР4-Q2 → [] — запит один раз при появі компонента
  }, [])

  return (
    <section id="vidhuky" className="rounded-2xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-7 shadow-sm md:col-span-2">
      <h2 className="mb-4 inline-block border-b-4 border-lime-300 pb-1 text-2xl font-bold text-slate-900 dark:text-white">
        Відгуки попередніх роботодавців
      </h2>
      {/* #умовний-рендеринг · ЛР4 → && : правий бік малюється, лише якщо лівий true */}
      {zavantazhennya && <p>Завантажую відгуки…</p>}
      {pomylka && <p>Не вдалося завантажити відгуки: {pomylka}</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* #map → для кожного коментаря з масиву — одна картка; key={k.id} — унікальний id з сервера */}
        {komentari.map((k) => (
          <article key={k.id} className="rounded-lg border-l-4 border-lime-300 bg-stone-100 dark:bg-slate-900 p-4">
            <h3 className="font-semibold capitalize">{k.name}</h3>
            <p className="mb-2 text-sm text-slate-500 dark:text-slate-400">{k.email}</p>
            <p>{k.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Reviews
