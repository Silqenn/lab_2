// #компонент → секція «Освіта»: статичний JSX
function Education() {
  return (
    <section id="osvita" className="rounded-2xl border border-stone-200 bg-white p-7 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <h2 className="mb-4 inline-block border-b-4 border-lime-300 pb-1 text-2xl font-bold text-slate-900">Освіта</h2>
      <article>
        <h3 className="text-lg font-semibold">Національний університет «Львівська політехніка»</h3>
        <p className="mt-2">Спеціальність: кібербезпека, група КБ-206</p>
        <p className="text-sm text-slate-500">
          <time dateTime="2025">2025</time> — дотепер
        </p>
      </article>
    </section>
  )
}

export default Education
