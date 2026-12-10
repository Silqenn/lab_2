// #props · П2.5 → Header отримує дані від App через props.
// { imya, posada, studiya } — деструктуризація: одразу дістаємо потрібні поля з об'єкта props
// #tailwind · ЛР3-Т1 → стилі задані утилітарними класами Tailwind прямо в className.
// Кожен клас = одна властивість CSS: p-7 → padding 1.75rem, rounded-2xl → border-radius,
// bg-white → фон, hover:shadow-lg → тінь при наведенні. Окремого CSS-файлу для компонента немає.
// #псевдокласи · ЛР3-Т4 → hover:bg-lime-300 — фон при наведенні; transition — плавно.
// Клас пункту меню однаковий для всіх 6 посилань, тому винесений у змінну
const menyu =
  'inline-block rounded-full border border-slate-600 px-4 py-2 text-sm transition hover:border-lime-300 hover:bg-lime-300 hover:text-slate-900'

function Header({ imya, posada, studiya, theme, onTheme }) {
  return (
    // #адаптивність · ЛР3-Т4 → md:grid-cols-[auto_1fr]: з 768px фото зліва, текст справа;
    // без префікса (телефон) — усе в одну колонку по центру
    <header className="grid items-center gap-x-10 bg-slate-900 px-6 py-12 text-center text-white md:grid-cols-[auto_1fr] md:px-[8vw] md:text-left">
      {/* #jsx #динаміка · П2.9 → у JSX змінні вставляються у фігурних дужках {imya}.
          alt зібраний шаблонним рядком `Фото: ${imya}` — підставиться ім'я з props.
          src="/images/..." — файл лежить у папці public, Vite віддає його з кореня сайту */}
      <img src="/images/denys.jpg" alt={`Фото: ${imya}`} width="240" height="300"
        className="mx-auto mb-5 w-40 rounded-2xl border-4 border-lime-300 shadow-lg md:row-span-4 md:mb-0 md:w-48" />
      <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{imya}</h1>
      <p className="mt-2 text-slate-300">
        {posada} <strong className="text-lime-300">{studiya}</strong>
      </p>
      <p className="text-slate-400">Львів, Україна</p>

      {/* #семантика → ті самі семантичні теги, що й у частині 1: header, nav, ul/li */}
      <nav>
        <ul className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
          <li><a className={menyu} href="#pro-mene">Про мене</a></li>
          <li><a className={menyu} href="#dosvid">Досвід</a></li>
          <li><a className={menyu} href="#proyekty">Проєкти</a></li>
          <li><a className={menyu} href="#osvita">Освіта</a></li>
          <li><a className={menyu} href="#navychky">Навички</a></li>
          <li><a className={menyu} href="#vidhuky">Відгуки</a></li>
          <li><a className={menyu} href="#kontakty">Контакти</a></li>
        </ul>
        {/* #тема · ЛР4-Ч2-З4 → кнопка ручного перемикання; onClick викликає функцію з App.
            Підпис показує, НА ЯКУ тему перемкне */}
        <button type="button" onClick={onTheme} className={`${menyu} mt-3 cursor-pointer bg-transparent`}>
          {theme === 'dark' ? 'Денна тема' : 'Нічна тема'}
        </button>
      </nav>
    </header>
  )
}

export default Header
