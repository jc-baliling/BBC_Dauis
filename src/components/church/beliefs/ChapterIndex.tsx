"use client";
import { contactNumber, phoneLink } from "@/src/content/contact";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { chapters } from "@/src/content/beliefs";

export function ChapterIndex() {
  const [active, setActive] = useState(chapters[0].id);
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(".chapters > section"),
    );
    let observer: IntersectionObserver;
    function watch() {
      observer?.disconnect();
      const line = Math.min(180, Math.round(window.innerHeight * 0.35));
      const update = () => {
        const current = sections
          .filter((section) => section.getBoundingClientRect().top <= line)
          .at(-1);
        setActive(current?.id ?? chapters[0].id);
      };
      observer = new IntersectionObserver(update, {
        rootMargin: `0px 0px -${window.innerHeight - line}px 0px`,
      });
      sections.forEach((section) => observer.observe(section));
      update();
    }
    watch();
    window.addEventListener("resize", watch);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", watch);
    };
  }, []);
  return (
    <aside className="card chapter-index">
      <div>
        <p className="kicker">Contents</p>
        <h2>Statement of Faith</h2>
      </div>
      <nav aria-label="Statement of Faith contents">
        {chapters.map(({ id, number, label, articles }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "true" : undefined}
          >
            <span>
              {number}. {label}
            </span>
            <small>
              {articles[0].number}
              {articles.length > 1 && "–" + articles.at(-1)?.number}
            </small>
          </a>
        ))}
      </nav>
      <div className="pastor">
        <p className="kicker">Have a question?</p>
        <p>
          Call us to speak with our pastor or join us this Sunday in Totolan,
          Dauis.
        </p>
        <a href={phoneLink}>
          <Phone size={17} />
          {contactNumber}
        </a>
      </div>
    </aside>
  );
}
