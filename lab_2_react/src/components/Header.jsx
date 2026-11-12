// #props · П2.5 → Header отримує дані від App через props.
// { imya, posada, studiya } — деструктуризація: одразу дістаємо потрібні поля з об'єкта props
function Header({ imya, posada, studiya }) {
  return (
    <header>
      {/* #jsx #динаміка · П2.9 → у JSX змінні вставляються у фігурних дужках {imya}.
          alt зібраний шаблонним рядком `Фото: ${imya}` — підставиться ім'я з props.
          src="/images/..." — файл лежить у папці public, Vite віддає його з кореня сайту */}
      <img src="/images/denys.jpg" alt={`Фото: ${imya}`} width="240" height="300" />
      <h1>{imya}</h1>
      <p>
        {posada} <strong>{studiya}</strong>
      </p>
      <p>Львів, Україна</p>

      {/* #семантика → ті самі семантичні теги, що й у частині 1: header, nav, ul/li */}
      <nav>
        <ul>
          <li><a href="#pro-mene">Про мене</a></li>
          <li><a href="#dosvid">Досвід</a></li>
          <li><a href="#proyekty">Проєкти</a></li>
          <li><a href="#osvita">Освіта</a></li>
          <li><a href="#navychky">Навички</a></li>
          <li><a href="#kontakty">Контакти</a></li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
