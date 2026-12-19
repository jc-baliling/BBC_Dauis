import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { programs, weeklyShowCount } from "@/src/content/radio";
import { SectionLabel } from "../Shared";
export function FeaturedOnAir() {
  const show = programs[0];
  return (
    <section className="ar-wrap mobile-section">
      <div>
        <SectionLabel>Weekly Broadcast Lineup</SectionLabel>
        <h2>Featured on Air</h2>
      </div>
      <article className="ar-dark">
        <span className="ar-chip">Flagship · {show.time}</span>
        <h3>{show.program}</h3>
        <b>{show.host}</b>
        <p>{show.shortDescription}</p>
      </article>
      <Link href="/lineup" className="ar-btn">
        View Full Lineup ({weeklyShowCount})
        <ArrowRight size={18} />
      </Link>
    </section>
  );
}
