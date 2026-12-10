// #компонент → секція «Досвід»: статичний JSX, без props
function Experience() {
  return (
    <section id="dosvid" className="rounded-2xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-7 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <h2 className="mb-4 inline-block border-b-4 border-lime-300 pb-1 text-2xl font-bold text-slate-900 dark:text-white">Досвід роботи</h2>
      <article>
        <h3 className="text-lg font-semibold">Засновник і розробник — ODYN</h3>
        <p className="mb-2 text-sm text-slate-500 dark:text-slate-400">
          {/* #jsx · П2.3 → у JSX атрибути пишуться camelCase: dateTime, а в HTML — datetime */}
          <time dateTime="2026">2026</time> — дотепер
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Створення сайтів «під ключ»: від лендінгу до інтернет-магазину</li>
          <li>Робота з клієнтами з України та США</li>
          <li>Налаштування домену, хостингу, аналітики та пошукової оптимізації (SEO)</li>
          <li>Підтримка сайтів після запуску</li>
        </ul>
      </article>
    </section>
  )
}

export default Experience
