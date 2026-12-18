import { Radio, Podcast, Globe, ArrowUp, ArrowUpRight } from "lucide-react";
import { ListenLiveButton } from "../player/ListenLiveButton";
import { facebook } from "@/src/content/radio";
const ways = [
  {
    icon: Radio,
    label: "01 · On the Radio",
    title: "FM 106.9",
    text: "Tune any FM radio receiver to 106.9 anywhere across Bohol.",
    action: <span>Tagbilaran City Signal</span>,
  },
  {
    icon: Podcast,
    label: "02 · Online Stream",
    title: "Listen Live Here",
    text: "Press Listen Live to stream on your phone or computer worldwide.",
    action: (
      <ListenLiveButton>
        Open the live player <ArrowUp size={16} />
      </ListenLiveButton>
    ),
  },
  {
    icon: Globe,
    label: "03 · On Facebook",
    title: "Anchor Radio 106.9FM",
    text: "Follow our page for full program schedules, announcements, and live video updates.",
    action: (
      <a href={facebook} target="_blank" rel="noopener noreferrer">
        Open Facebook <ArrowUpRight size={16} />
      </a>
    ),
  },
];
export function TuneInCards() {
  return (
    <section className="tune">
      <div className="bounds">
        <div className="split">
          <div>
            <p className="kicker">Listen Wherever You Are</p>
            <h2>Three Ways to Tune In</h2>
          </div>
          <p>
            Whether you&apos;re driving through Bohol or listening from
            overseas, Anchor Radio is always one tap away.
          </p>
        </div>
        <div className="tune-grid">
          {ways.map(({ icon: Icon, label, title, text, action }) => (
            <article className="card" key={title}>
              <div className="kicker">
                <span className="round-icon">
                  <Icon size={19} />
                </span>
                {label}
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              <div className="tune-action">{action}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
