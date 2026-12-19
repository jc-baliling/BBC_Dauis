import { contactNumber, phoneLink } from "@/src/content/contact";
import { Navigation, Phone } from "lucide-react";
import { TrackedAnchor } from "@/components/tracked-link";
import { church as c } from "@/src/content/landing";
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
              href={phoneLink}
            >
              <Phone />
              {c.call} {contactNumber}
            </TrackedAnchor>
          </div>
        </div>
        <div className="card lines">
          <p className="kicker">{c.lines}</p>
          <div>
            <strong>Church &amp; Anchor Radio</strong>
            <TrackedAnchor event="call_click" href={phoneLink}>
              {contactNumber}
            </TrackedAnchor>
          </div>
        </div>
      </div>
    </section>
  );
}
