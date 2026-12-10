// ЛР4, частина 2, завдання 3 — модальне вікно з формою через 1 хвилину.
// #useState #useEffect #setTimeout #умовний-рендеринг #formspree
import { useState, useEffect } from 'react'

// Однаковий клас для всіх полів (як у Contacts.jsx)
const pole =
  'w-full rounded-lg border border-stone-300 bg-stone-50 px-3 py-2 dark:border-slate-600 dark:bg-slate-900 focus:ring-4 focus:ring-lime-300 focus:outline-none'

function ContactForm() {
  // #useState · isOpen — чи видно вікно. Початково false (сховане)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // #setTimeout → через 60000 мс (1 хвилина) один раз ставимо isOpen = true
    const timer = setTimeout(() => setIsOpen(true), 60000)
    // #cleanup → функція, яку повертає ефект, React викличе при зникненні компонента:
    // скасовуємо таймер, щоб він не спрацював для вже неіснуючого компонента
    return () => clearTimeout(timer)
    // [] — таймер запускається один раз при появі компонента
  }, [])

  // #умовний-рендеринг · ЛР4 → поки isOpen = false, компонент нічого не малює
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white dark:bg-slate-800 p-6" role="dialog" aria-modal="true">
        <h2 className="mb-4 text-2xl font-bold">Залишилися питання?</h2>
        {/* #formspree → звичайний <form>: action — адреса Formspree, method="POST".
            name у полів — ключі, під якими дані прийдуть у листі */}
        <form className="space-y-4" action="https://formspree.io/f/VASH_ENDPOINT" method="POST">
          <p>
            <label className="mb-1 block text-sm font-medium" htmlFor="m-imya">Ім'я</label>
            <input className={pole} type="text" id="m-imya" name="imya" required />
          </p>
          <p>
            <label className="mb-1 block text-sm font-medium" htmlFor="m-email">Email</label>
            <input className={pole} type="email" id="m-email" name="email" required />
          </p>
          <p>
            <label className="mb-1 block text-sm font-medium" htmlFor="m-telefon">Номер телефону</label>
            <input className={pole} type="tel" id="m-telefon" name="telefon" required />
          </p>
          <p>
            <label className="mb-1 block text-sm font-medium" htmlFor="m-tekst">Повідомлення</label>
            <textarea className={pole} id="m-tekst" name="povidomlennya" rows="4" required />
          </p>
          <p className="flex gap-2">
            <button className="rounded-full bg-lime-300 px-6 py-3 font-bold text-slate-900 hover:bg-lime-400" type="submit">Надіслати</button>
            {/* type="button" — щоб кнопка НЕ відправляла форму; onClick ставить isOpen назад у false */}
            <button className="rounded-full border border-stone-300 px-6 py-3 font-bold dark:border-slate-600" type="button" onClick={() => setIsOpen(false)}>Закрити</button>
          </p>
        </form>
      </div>
    </div>
  )
}

export default ContactForm
