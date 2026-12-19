import { notFound } from "next/navigation";
import { showStations } from "@/src/content/flags";
import { stations } from "@/src/content/stations";
import { Band, pageMeta } from "@/src/components/radio/Shared";
const title = "Sister Stations",
  description = "Find a station in our regional network.";
export const metadata = pageMeta(title, description);
export default function Stations() {
  if (!showStations) notFound();
  return (
    <>
      <Band title={title} description={description} />
      <section className="ar-wrap ar-section grid lg:grid-cols-2 gap-6">
        {stations.map((s) => (
          <article key={s.name} className="ar-box">
            <h2>{s.name}</h2>
            <p>
              {s.frequency} · {s.city}
            </p>
            <a
              className="ar-btn"
              href={"tel:" + s.phone.replace(/[^+0-9]/g, "")}
            >
              {s.phone}
            </a>
            <a
              className="ar-btn outline-btn"
              href={s.facebook}
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </article>
        ))}
      </section>
    </>
  );
}
