import Image from "next/image";
import { Moon } from "lucide-react";
import { programs } from "@/src/content/radio";
import { PlayLiveButton } from "../player/PlayLiveButton";
export function ProgramCard({ shows }: { shows: (typeof programs)[number][] }) {
  const s = shows[0];
  const night = s.icon === Moon;
  const chip = <span className={"ar-chip " + s.days}>{s.time}</span>;
  if (night && "host" in s && "description" in s)
    return (
      <article className="ar-box ar-night lg:col-span-3">
        <div>
          {chip} <span className="ar-label">{s.category}</span>
          <h3>
            {s.program} — {s.host}
          </h3>
          <p>{s.description}</p>
        </div>
        <PlayLiveButton className="ar-btn">
          <Moon size={18} />
          Tune In Tonight
        </PlayLiveButton>
      </article>
    );
  return (
    <article className="ar-box">
      {"artwork" in s && (
        <Image
          src={s.artwork}
          width={1920}
          height={1080}
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="mb-4 h-auto w-full rounded-xl"
          alt=""
        />
      )}
      {shows.length > 1 ? (
        <>
          {"host" in s && <b>{s.host}</b>}
          <ul className="w-full divide-y divide-[var(--rule)]">
            {shows.map((show) => (
              <li key={show.program} className="pb-4">
                <h3>{show.program}</h3>
                <span className={"ar-chip " + show.days}>{show.time}</span>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <div className="flex justify-between gap-2 items-center">{chip}</div>
          <h3>{s.program}</h3>
          {"host" in s && <b>{s.host}</b>}
        </>
      )}
      {"description" in s && <p>{s.description}</p>}
      <div className="ar-row">
        <span className="ar-label">
          {shows.length > 1 && "cardGroup" in s ? s.cardGroup : s.category}
        </span>
      </div>
    </article>
  );
}
