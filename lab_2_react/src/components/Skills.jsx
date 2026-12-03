// #props #map-key · П2.5 П2.9 → навички приходять масивом РЯДКІВ через props
// і виводяться списком через .map(). key = сам рядок, бо навички не повторюються
function Skills({ navychky }) {
  return (
    <section id="navychky" className="rounded-2xl border border-stone-200 bg-white p-7 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <h2 className="mb-4 inline-block border-b-4 border-lime-300 pb-1 text-2xl font-bold text-slate-900">Навички</h2>
      <ul className="flex flex-wrap gap-2">
        {navychky.map((n) => (
          <li key={n} className="rounded-full bg-slate-900 px-3 py-1 text-sm text-white">{n}</li>
        ))}
      </ul>
    </section>
  )
}

export default Skills
