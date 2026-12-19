import { PlayCircle, Moon, Mic } from "lucide-react";
import { programs } from "@/src/content/radio";
import { ListenLiveButton } from "../player/ListenLiveButton";
export function ProgramCard({ show: s }: { show: (typeof programs)[number] }) {
  const flag = s.icon === Mic,
    night = s.icon === Moon;
  const chip = (
    <span className={"ar-chip " + s.days}>
      {flag && "Flagship · "}
      {s.time}
    </span>
  );
  if (night)
    return (
      <article className="ar-box ar-night lg:col-span-3">
        <div>
          {chip} <span className="ar-label">{s.category}</span>
          <h3>
            {s.program} — {s.host}
          </h3>
          <p>{s.description}</p>
        </div>
        <ListenLiveButton className="ar-btn">
          <Moon size={18} />
          Tune In Tonight
        </ListenLiveButton>
      </article>
    );
  return (
    <article className={"ar-box " + (flag ? "ar-dark lg:col-span-2" : "")}>
      <div className="flex justify-between gap-2 items-center">
        {chip}
        {flag && <Mic />}
      </div>
      <h3>{s.program}</h3>
      <b>{s.host}</b>
      <p>{s.description}</p>
      <div className="ar-row">
        <span className="ar-label">{s.category}</span>
        {flag && (
          <ListenLiveButton className="flex items-center gap-2">
            <PlayCircle size={18} />
            Listen Live
          </ListenLiveButton>
        )}
      </div>
    </article>
  );
}
