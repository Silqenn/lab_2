// #props #map-key · П2.5 П2.9 → навички приходять масивом РЯДКІВ через props
// і виводяться списком через .map(). key = сам рядок, бо навички не повторюються
function Skills({ navychky }) {
  return (
    <section id="navychky">
      <h2>Навички</h2>
      <ul>
        {navychky.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </section>
  )
}

export default Skills
