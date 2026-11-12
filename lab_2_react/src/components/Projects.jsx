// #props · П2.5 → масив proyekty приходить від App через props
function Projects({ proyekty }) {
  return (
    <section id="proyekty">
      <h2>Проєкти</h2>
      <p>Реальні сайти клієнтів, які працюють зараз:</p>
      <ul>
        {/* #map-key · П2.9 → .map() проходить по масиву і з КОЖНОГО об'єкта робить <li>.
            Так список будується з даних, а не переписується руками 5 разів.
            key — унікальна мітка кожного пункту: React по ній розуміє, який саме елемент
            змінився, і перемальовує лише його. Тут key = url, бо адреси не повторюються */}
        {proyekty.map((p) => (
          <li key={p.url}>
            {/* #безпека → target="_blank" + rel="noopener noreferrer": нова вкладка
                не отримує доступу до моєї сторінки (захист від tabnabbing) */}
            <a href={p.url} target="_blank" rel="noopener noreferrer">
              {p.nazva}
            </a>{' '}
            — {p.opys}
          </li>
        ))}
      </ul>
      <p>
        {/* #jsx → {' '} — явний пробіл: JSX «з'їдає» пробіли на переносі рядка */}
        Усі роботи — у портфоліо:{' '}
        <a href="https://odyn-sites.vercel.app" target="_blank" rel="noopener noreferrer">
          odyn-sites.vercel.app
        </a>
      </p>
    </section>
  )
}

export default Projects
