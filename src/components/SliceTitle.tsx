const TEXT = "Sushi that comes to you, one plate at a time.";

/* The title is cut like a roll, once on page load: two halves meet on a diagonal and a blade flashes along the seam. */
export default function SliceTitle() {
  return (
    <h1 className="slice" aria-label={TEXT}>
      <span className="half half-top" aria-hidden="true">{TEXT}</span>
      <span className="half half-bottom" aria-hidden="true">{TEXT}</span>
      <svg className="blade" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <polygon points="0,59.4 50,49.3 100,40 50,50.7" />
      </svg>
    </h1>
  );
}