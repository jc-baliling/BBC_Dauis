import { contactNumber, phoneLink } from "@/src/content/contact";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
export function InvitationBand() {
  return (
    <section className="invitation">
      <div className="stack bounds">
        <p className="kicker">
          Sundays at 9:00 AM &amp; 10:00 AM · Totolan, Dauis
        </p>
        <h2>Come and hear God’s Word taught each Sunday.</h2>
        <p>
          Whether you are exploring the Christian faith or looking for a
          Bible-believing church home in Bohol, you are warmly welcome.
        </p>
        <div className="actions">
          <Link className="pill white" href="/church/visit">
            Visit Us This Sunday <ArrowRight />
          </Link>
          <a className="pill outline-pill" href={phoneLink}>
            Call {contactNumber}
          </a>
        </div>
      </div>
    </section>
  );
}
