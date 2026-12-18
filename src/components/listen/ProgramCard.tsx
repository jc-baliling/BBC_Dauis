import { Radio } from "lucide-react";
import type { programs } from "@/src/content/programs";
export function ProgramCard({ item }: { item: (typeof programs)[number] }) {
  const { program, time, host, description, category, icon: Icon } = item;
  return (
    <article className="card show-card">
      <div className="show-top">
        <span>{time}</span>
        <span className="round-icon">
          <Icon size={19} />
        </span>
      </div>
      <h3>{program}</h3>
      <p className="presenter">{host}</p>
      <p>{description}</p>
      <div className="show-category kicker">
        <Radio size={17} />
        {category}
      </div>
    </article>
  );
}
