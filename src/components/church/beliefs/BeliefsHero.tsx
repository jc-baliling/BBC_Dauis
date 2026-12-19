import Image from "next/image";
import { BookOpen } from "lucide-react";
import { chapters } from "@/src/content/beliefs";
export function BeliefsHero() {
  return (
    <section className="faith-hero">
      <Image
        src="/images/beliefs.jpg"
        alt=""
        fill
        sizes="100vw"
        loading="eager"
      />
      <div className="stack bounds">
        <p className="faith-badge">
          <BookOpen size={18} />
          Our Foundation · Statement of Faith
        </p>
        <h1>What We Believe</h1>
        <p className="intro">
          Our church stands on the verbally inspired and infallible Word of God,
          from Genesis 1:1 to Revelation 22:21. Below are the nine foundational
          convictions that guide our faith and mission.
        </p>
        <nav aria-label="Jump to chapter" className="actions">
          {chapters.map((c) => (
            <a className="pill outline-pill" key={c.id} href={`#${c.id}`}>
              {c.number}. {c.number === "IV" ? "The Church" : c.label}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
