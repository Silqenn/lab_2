// #компонент · П2.2 → найпростіший компонент: функція без props, повертає статичний JSX
function About() {
  return (
    <section id="pro-mene" className="rounded-2xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-7 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <h2 className="mb-4 inline-block border-b-4 border-lime-300 pb-1 text-2xl font-bold text-slate-900 dark:text-white">Про мене</h2>
      <p className="mb-3 leading-relaxed">
        Проєктую й запускаю сайти для малого бізнесу: сервісів, майстрів, виробництв і магазинів.
        Клієнт працює напряму з виконавцем, без менеджерів і посередників.
      </p>
      <p className="mb-3 leading-relaxed">
        Навчаюсь на спеціальності <em>«Кібербезпека»</em>, тому дивлюсь на кожен сайт очима
        безпековика: захищені форми, домен і доступи оформлені на власника бізнесу.
      </p>
    </section>
  )
}

export default About
