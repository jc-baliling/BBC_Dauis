import { notFound } from "next/navigation";
import { RadioTower } from "lucide-react";
import { featureFlags } from "@/src/content/flags";
import { stations } from "@/src/content/stations";
import { Band, Call, pageMeta } from "@/src/components/radio/Shared";
const title = "Sister Stations",
  description = stations.length
    ? "Find a station in our regional network."
    : "Contact Anchor Radio for information about stations in your area.";
export const metadata = pageMeta(
  "/stations",
  "Sister Stations",
  "Explore the Anchor Radio network and find a sister station in your region.",
);
export default function Stations() {
  if (!featureFlags.stations) notFound();
  return (
    <>
      <Band title={title} description={description} />
      <section className="ar-wrap ar-section grid lg:grid-cols-2 gap-6">
        {!stations.length && (
          <div className="ar-box lg:col-span-2">
            <RadioTower aria-hidden size={32} />
            <h2>Station directory</h2>
            <p>
              No sister stations are listed yet. Call the studio to ask about
              local frequencies.
            </p>
            <Call />
          </div>
        )}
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
