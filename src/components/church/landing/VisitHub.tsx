import { Navigation, Phone } from "lucide-react";
import { TrackedAnchor } from "@/components/tracked-link";
import { church as c, phones } from "@/src/content/landing";
const tel = (number: string) => "tel:" + number.replaceAll("-", "");
export function VisitHub() {
  return (
    <section className="hello">
      <div className="bounds pair">
        <div className="stack">
          <div>
            <p className="kicker">{c.visitLabel}</p>
            <h2>{c.visitTitle}</h2>
          </div>
          <p>{c.address}</p>
          <div className="actions">
            <TrackedAnchor
              event="directions_click"
              href={c.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="pill"
            >
              <Navigation />
              {c.directions}
            </TrackedAnchor>
            <TrackedAnchor
              event="call_click"
              className="pill white"
              href={tel(phones[0][1])}
            >
              <Phone />
              {c.call} {phones[0][1]}
            </TrackedAnchor>
          </div>
        </div>
        <div className="card lines">
          <p className="kicker">{c.lines}</p>
          {phones.map(([name, number]) => (
            <div key={name}>
              <strong>{name}</strong>
              <TrackedAnchor event="call_click" href={tel(number)}>
                {number}
              </TrackedAnchor>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
