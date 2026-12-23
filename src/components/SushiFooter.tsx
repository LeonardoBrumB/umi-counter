const curtains = [
  ["Open", "Tuesday to Sunday", "11:30 am to 10:00 pm"],
  ["The counter", "Twelve seats", "at the belt"],
  ["Walk in", "No reservation", "needed"],
];

/* Sushi bar entrance: two lanterns, a noren curtain with the visit details and a wave pattern. */
export default function SushiFooter() {
  return (
    <footer id="visit" className="shop">
      <div className="wrap">
        <div className="shop-sign">
          <span className="lantern" aria-hidden="true" />
          <h2>Come sit at the counter</h2>
          <span className="lantern" aria-hidden="true" />
        </div>
        <ul className="noren">
          {curtains.map(([title, a, b]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{a}<br />{b}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="waves">
        <p className="shop-name">Umi Counter</p>
        <p className="shop-note">Umi Counter is a concept project, not a real restaurant. Dish photos are AI-generated.</p>
      </div>
    </footer>
  );
}