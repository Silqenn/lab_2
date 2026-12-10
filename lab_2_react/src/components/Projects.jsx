// #props · П2.5 → масив proyekty приходить від App через props
function Projects({ proyekty }) {
  return (
    <section id="proyekty" className="rounded-2xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-7 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg md:col-span-2">
      <h2 className="mb-4 inline-block border-b-4 border-lime-300 pb-1 text-2xl font-bold text-slate-900 dark:text-white">Проєкти</h2>
      <p className="mb-4">Реальні сайти клієнтів, які працюють зараз:</p>
      {/* #grid → sm:grid-cols-2 lg:grid-cols-3: 1 колонка на телефоні, 2 на планшеті, 3 на ПК */}
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {/* #map-key · П2.9 → .map() проходить по масиву і з КОЖНОГО об'єкта робить <li>.
            Так список будується з даних, а не переписується руками 5 разів.
            key — унікальна мітка кожного пункту: React по ній розуміє, який саме елемент
            змінився, і перемальовує лише його. Тут key = url, бо адреси не повторюються */}
        {proyekty.map((p) => (
          <li key={p.url} className="rounded-lg border-l-4 border-lime-300 bg-stone-100 dark:bg-slate-900 p-4 transition hover:bg-lime-50 dark:hover:bg-slate-700">
            {/* #безпека → target="_blank" + rel="noopener noreferrer": нова вкладка
                не отримує доступу до моєї сторінки (захист від tabnabbing) */}
            <a className="font-semibold text-blue-700 dark:text-blue-300 underline-offset-4 hover:underline" href={p.url} target="_blank" rel="noopener noreferrer">
              {p.nazva}
            </a>{' '}
            — {p.opys}
          </li>
        ))}
      </ul>
      <p className="mt-4">
        {/* #jsx → {' '} — явний пробіл: JSX «з'їдає» пробіли на переносі рядка */}
        Усі роботи — у портфоліо:{' '}
        <a className="font-medium text-blue-700 dark:text-blue-300 underline-offset-4 hover:underline"  href="https://odyn-sites.vercel.app" target="_blank" rel="noopener noreferrer">
          odyn-sites.vercel.app
        </a>
      </p>
    </section>
  )
}

export default Projects
