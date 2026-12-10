// #jsx · П2.3 → тут найкраще видно відмінності JSX від HTML:
//   1) htmlFor замість for (бо for — зарезервоване слово JavaScript, як і class → className);
//   2) усі теги закриті: <input />, <br />, <textarea /> — інакше JSX не скомпілюється
// #псевдокласи · ЛР3-Т4 → focus:ring-4 focus:ring-lime-300 — лайм-обвідка, коли в полі курсор.
// Однаковий клас для всіх полів форми винесений у змінну
const pole =
  'w-full rounded-lg border border-stone-300 bg-stone-50 px-3 py-2 transition dark:border-slate-600 dark:bg-slate-900 dark:focus:bg-slate-900 focus:border-slate-900 dark:focus:border-lime-300 focus:bg-white focus:ring-4 focus:ring-lime-300 focus:outline-none'

function Contacts() {
  return (
    <section id="kontakty" className="rounded-2xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-7 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg md:col-span-2">
      <h2 className="mb-4 inline-block border-b-4 border-lime-300 pb-1 text-2xl font-bold text-slate-900 dark:text-white">Контакти</h2>
      <address className="space-y-1 not-italic">
        Пошта: <a className="font-medium text-blue-700 dark:text-blue-300 underline-offset-4 hover:underline"  href="mailto:Denys.Odynchak.KB.2025@lpnu.ua">Denys.Odynchak.KB.2025@lpnu.ua</a>
        <br />
        Телефон: <a className="font-medium text-blue-700 dark:text-blue-300 underline-offset-4 hover:underline"  href="tel:+380997521737">+38 (099) 752-17-37</a>
        <br />
        Telegram:{' '}
        <a className="font-medium text-blue-700 dark:text-blue-300 underline-offset-4 hover:underline"  href="https://t.me/odyn_sites" target="_blank" rel="noopener noreferrer">
          @odyn_sites
        </a>
      </address>

      <h3 className="mt-7 text-lg font-semibold">Написати мені</h3>
      {/* #форма → та сама форма, що й у частині 1: method="get", required, label */}
      <form className="mt-4 max-w-xl space-y-4" action="#" method="get">
        <p>
          {/* #jsx #label → htmlFor="imya" = id поля (у HTML це for="imya") */}
          <label className="mb-1 block text-sm font-medium" htmlFor="imya">Ваше ім'я</label>
          <input className={pole} type="text" id="imya" name="imya" placeholder="Наприклад, Олена" required />
        </p>
        <p>
          <label className="mb-1 block text-sm font-medium" htmlFor="email">Електронна пошта</label>
          <input className={pole} type="email" id="email" name="email" placeholder="name@example.com" required />
        </p>
        <p>
          <label className="mb-1 block text-sm font-medium" htmlFor="telefon">Телефон</label>
          <input className={pole} type="tel" id="telefon" name="telefon" placeholder="+380 XX XXX XX XX" />
        </p>
        <p>
          <label className="mb-1 block text-sm font-medium" htmlFor="tema">Тема</label>
          <select className={pole} id="tema" name="tema">
            <option value="sayt">Потрібен сайт</option>
            <option value="spivpratsya">Співпраця</option>
            <option value="inshe">Інше</option>
          </select>
        </p>
        <p>
          <label className="mb-1 block text-sm font-medium" htmlFor="povidomlennya">Повідомлення</label>
          {/* #jsx → у HTML textarea має закриваючий тег, у JSX можна самозакритий */}
          <textarea className={pole} id="povidomlennya" name="povidomlennya" rows="4" cols="40" placeholder="Коротко опишіть задачу" />
        </p>
        <p>
          <button className="rounded-full bg-lime-300 px-7 py-3 font-bold text-slate-900 transition hover:scale-105 hover:bg-lime-400 active:scale-95" type="submit">Надіслати</button>
        </p>
      </form>
    </section>
  )
}

export default Contacts
