import { categories } from "../lib/data";

export function Marquee() {
  const items = categories.map((c) => c.label);
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((n) => (
          <ul key={n} className="marquee__row">
            {row.map((label, i) => (
              <li key={`${n}-${i}`}>
                {label}
                <span className="marquee__star">✱</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
