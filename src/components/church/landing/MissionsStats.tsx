import { missions as m } from "@/src/content/missions";
export function MissionsStats() {
  return (
    <div className="stack">
      <div>
        <p className="kicker">{m.label}</p>
        <h2>{m.title}</h2>
      </div>
      <p>{m.description}</p>
      <div className="totals">
        {m.stats.map(([number, label]) => (
          <div key={label}>
            <b data-count={number}>{number}</b>
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
