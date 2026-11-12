// #jsx · П2.3 → тут найкраще видно відмінності JSX від HTML:
//   1) htmlFor замість for (бо for — зарезервоване слово JavaScript, як і class → className);
//   2) усі теги закриті: <input />, <br />, <textarea /> — інакше JSX не скомпілюється
function Contacts() {
  return (
    <section id="kontakty">
      <h2>Контакти</h2>
      <address>
        Пошта: <a href="mailto:Denys.Odynchak.KB.2025@lpnu.ua">Denys.Odynchak.KB.2025@lpnu.ua</a>
        <br />
        Телефон: <a href="tel:+380997521737">+38 (099) 752-17-37</a>
        <br />
        Telegram:{' '}
        <a href="https://t.me/odyn_sites" target="_blank" rel="noopener noreferrer">
          @odyn_sites
        </a>
      </address>

      <h3>Написати мені</h3>
      {/* #форма → та сама форма, що й у частині 1: method="get", required, label */}
      <form action="#" method="get">
        <p>
          {/* #jsx #label → htmlFor="imya" = id поля (у HTML це for="imya") */}
          <label htmlFor="imya">Ваше ім'я</label>
          <br />
          <input type="text" id="imya" name="imya" placeholder="Наприклад, Олена" required />
        </p>
        <p>
          <label htmlFor="email">Електронна пошта</label>
          <br />
          <input type="email" id="email" name="email" placeholder="name@example.com" required />
        </p>
        <p>
          <label htmlFor="telefon">Телефон</label>
          <br />
          <input type="tel" id="telefon" name="telefon" placeholder="+380 XX XXX XX XX" />
        </p>
        <p>
          <label htmlFor="tema">Тема</label>
          <br />
          <select id="tema" name="tema">
            <option value="sayt">Потрібен сайт</option>
            <option value="spivpratsya">Співпраця</option>
            <option value="inshe">Інше</option>
          </select>
        </p>
        <p>
          <label htmlFor="povidomlennya">Повідомлення</label>
          <br />
          {/* #jsx → у HTML textarea має закриваючий тег, у JSX можна самозакритий */}
          <textarea id="povidomlennya" name="povidomlennya" rows="4" cols="40" placeholder="Коротко опишіть задачу" />
        </p>
        <p>
          <button type="submit">Надіслати</button>
        </p>
      </form>
    </section>
  )
}

export default Contacts
