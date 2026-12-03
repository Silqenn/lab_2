// #динаміка · П2.9 → рік рахує JavaScript (new Date().getFullYear()),
// а в JSX він вставляється через {rik}. У частині 1 рік був вписаний руками — тут сам оновиться
const rik = new Date().getFullYear()

// #props → ім'я приходить від App
function Footer({ imya }) {
  return (
    <footer className="bg-slate-900 py-6 text-center text-sm text-slate-400">
      <p>
        &copy; {rik} {imya}, вебстудія ODYN
      </p>
    </footer>
  )
}

export default Footer
