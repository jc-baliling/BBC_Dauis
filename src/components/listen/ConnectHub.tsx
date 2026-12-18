import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { hotline, phoneLink, facebook } from "@/src/content/radio";
export function ConnectHub() {
  return (
    <section className="connect">
      <div className="bounds pair">
        <article className="card">
          <p className="kicker">In-Person Worship</p>
          <h3>Join us this Sunday in Dauis</h3>
          <p>
            Sunday worship begins at 10:00 AM at Hontanosas Rd., Zone 1,
            Totolan, Dauis.
          </p>
          <div className="actions">
            <Link href="/visit" className="pill">
              Plan Your Visit <ArrowRight />
            </Link>
          </div>
        </article>
        <article className="card">
          <p className="kicker">Listener Support</p>
          <h3>Call or message the radio team</h3>
          <p>
            Reach Anchor Radio 106.9FM for prayer requests, song dedications, or
            ministry inquiries.
          </p>
          <div className="actions">
            <a className="pill" href={phoneLink}>
              <Phone />
              Call {hotline}
            </a>
            <a
              className="pill white"
              href={facebook}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message on Facebook
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
