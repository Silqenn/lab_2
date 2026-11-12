// #компонент → секція «Досвід»: статичний JSX, без props
function Experience() {
  return (
    <section id="dosvid">
      <h2>Досвід роботи</h2>
      <article>
        <h3>Засновник і розробник — ODYN</h3>
        <p>
          {/* #jsx · П2.3 → у JSX атрибути пишуться camelCase: dateTime, а в HTML — datetime */}
          <time dateTime="2026">2026</time> — дотепер
        </p>
        <ul>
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
