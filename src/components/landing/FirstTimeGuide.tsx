import { Hand, BookOpen, MapPin } from "lucide-react";
import { gatherings as g } from "@/src/content/services";
const icons = [Hand, BookOpen, MapPin];
export function FirstTimeGuide() {
  return (
    <aside className="card stack newcomers">
      <div>
        <p className="kicker">{g.guide}</p>
        <h3>{g.expect}</h3>
      </div>
      {g.items.map(([title, body], index) => {
        const Icon = icons[index];
        return (
          <div className="tip" key={title}>
            <Icon />
            <div>
              <strong>{title}</strong>
              <p>{body}</p>
            </div>
          </div>
        );
      })}
    </aside>
  );
}
