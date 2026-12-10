// ════════════════════════════════════════════════════════════════════
// ЛР4, частина 1 — JavaScript для резюме (index.html).
// Підказки для захисту — хештеги, Ctrl+F → #хештег.
// #localStorage #fetch #async #події #дата #modalka #тема
// ════════════════════════════════════════════════════════════════════

// #const · ЛР4-Q4 → const — змінна, яку не перепризначають; let — змінна, що міняється.
// Номер варіанта (= номер у журналі групи) — підставляється в адресу запиту
const VARIANT = 19
// 1 хвилина = 60 000 мілісекунд
const ZATRYMKA_MODALKY = 60000

// ────────────────────────────────────────────────────────────────────
// 1. #localStorage · ЛР4-З1 — інформація про ОС і браузер
// ────────────────────────────────────────────────────────────────────

// Збираємо все, що браузер сам про себе розповідає. Це об'єкт: «назва поля → значення»
function zibratyInfo() {
  return {
    userAgent: navigator.userAgent, // рядок-«візитка» браузера (назва, версія, ОС)
    platform: navigator.platform, // платформа (наприклад, Win32)
    mova: navigator.language, // основна мова браузера
    movy: navigator.languages.join(', '), // усі мови за пріоритетом
    cookies: navigator.cookieEnabled, // чи дозволені cookie
    onlineMerezha: navigator.onLine, // чи є інтернет
    yadraCPU: navigator.hardwareConcurrency, // кількість логічних ядер процесора
    ekran: `${screen.width}x${screen.height}`, // розмір екрана
    glybynaKolioru: screen.colorDepth + ' біт', // глибина кольору
    chasovyiPoyas: Intl.DateTimeFormat().resolvedOptions().timeZone, // часовий пояс
  }
}

// #localStorage → зберігаємо кожне значення окремо: setItem(ключ, значення).
// localStorage зберігає ЛИШЕ рядки, тому String(...) перетворює булеві й числа на текст
function zberehtyVLocalStorage(info) {
  for (const [kluch, znachennya] of Object.entries(info)) {
    localStorage.setItem(kluch, String(znachennya))
  }
}

// #localStorage → читаємо ВСЕ, що лежить у сховищі: localStorage.length — кількість записів,
// localStorage.key(i) — ключ за номером, getItem(ключ) — значення. Малюємо в футері
function pokazatyLocalStorage() {
  const spysok = document.getElementById('systema-info')
  spysok.innerHTML = '' // очищаємо, щоб при повторному виклику не було дублів
  for (let i = 0; i < localStorage.length; i++) {
    const kluch = localStorage.key(i)
    const dt = document.createElement('dt') // dt — «термін» у списку dl
    dt.textContent = kluch
    const dd = document.createElement('dd') // dd — його значення
    dd.textContent = localStorage.getItem(kluch)
    spysok.append(dt, dd)
  }
}

zberehtyVLocalStorage(zibratyInfo())
pokazatyLocalStorage()

// ────────────────────────────────────────────────────────────────────
// 2. #fetch #async · ЛР4-З2 — відгуки з сервера (JSONPlaceholder)
// ────────────────────────────────────────────────────────────────────

// #async-await · ЛР4-З2 → async-функція: усередині можна писати await — «дочекайся результату».
// Мережевий запит триває час, і await не зупиняє всю сторінку, а лише цю функцію
async function zavantazhytyVidhuky() {
  const status = document.getElementById('vidhuky-status')
  const spysok = document.getElementById('vidhuky-spysok')
  try {
    // #fetch → відправляємо GET-запит; замість 1 у адресі — номер варіанта 19
    const vidpovid = await fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`)
    // fetch НЕ кидає помилку на 404/500, тому статус перевіряємо вручну
    if (!vidpovid.ok) throw new Error('Сервер відповів зі статусом ' + vidpovid.status)
    // .json() — розбирає тіло відповіді з JSON-тексту в масив об'єктів
    const komentari = await vidpovid.json()

    // forEach іде по масиву в тому порядку, в якому коментарі прийшли з сервера
    komentari.forEach((k) => {
      const kartka = document.createElement('article')
      kartka.className = 'vidhuk'
      kartka.innerHTML = `<h3></h3><p class="vidhuk-email"></p><p></p>`
      // textContent (а не innerHTML) — щоб чужий текст не міг вставити HTML-код на сторінку
      kartka.querySelector('h3').textContent = k.name
      kartka.querySelector('.vidhuk-email').textContent = k.email
      kartka.querySelector('p:last-child').textContent = k.body
      spysok.append(kartka)
    })
    status.hidden = true // повідомлення «Завантажую» більше не потрібне
  } catch (pomylka) {
    // #catch → мережі немає або сервер недоступний
    status.textContent = 'Не вдалося завантажити відгуки: ' + pomylka.message
  }
}

zavantazhytyVidhuky()

// ────────────────────────────────────────────────────────────────────
// 3. #modalka #setTimeout · ЛР4-З3 — форма зворотного зв'язку через 1 хвилину
// ────────────────────────────────────────────────────────────────────

const modalka = document.getElementById('modalka')

// #setTimeout → виконати функцію ОДИН раз через вказаний час (мс).
// (setInterval, навпаки, повторює щоразу через інтервал)
setTimeout(() => {
  modalka.hidden = false // прибираємо атрибут hidden — вікно з'являється
}, ZATRYMKA_MODALKY)

// #події #addEventListener · ЛР4-Q3 → слухач події: «коли клікнуть — виконай функцію»
document.getElementById('modalka-zakryty').addEventListener('click', () => {
  modalka.hidden = true
})

// ────────────────────────────────────────────────────────────────────
// 4. #тема #Date · ЛР4-З4 — денна/нічна тема
// ────────────────────────────────────────────────────────────────────

const temaKnopka = document.getElementById('tema-knopka')

// Вмикає або вимикає клас dark на body; у CSS (body.dark) змінюються кольори.
// Підпис кнопки показує, НА ЯКУ тему вона перемкне
function vstanovytyTemu(nichna) {
  document.body.classList.toggle('dark', nichna)
  temaKnopka.textContent = nichna ? 'Денна тема' : 'Нічна тема'
}

// #Date → new Date() — поточний час на комп'ютері користувача; getHours() — година 0–23.
// Денна тема: з 07:00 до 21:00 (21:00 уже нічна, тому < 21). Решта часу — нічна
const godyna = new Date().getHours()
const nichnyi = godyna < 7 || godyna >= 21
vstanovytyTemu(nichnyi)

// Ручне перемикання: classList.contains('dark') — чи зараз темна; ставимо протилежну
temaKnopka.addEventListener('click', () => {
  vstanovytyTemu(!document.body.classList.contains('dark'))
})
