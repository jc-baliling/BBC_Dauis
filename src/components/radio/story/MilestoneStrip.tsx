import { Church, Radio, Globe } from "lucide-react";
import { story } from "@/src/content/story";
const icons = { Church, Radio, Globe };
export function MilestoneStrip() {
  return (
    <ol className="milestones grid lg:grid-cols-3">
      {story.milestones.map(({ label, title, icon }) => {
        const Icon = icons[icon];
        return (
          <li key={label}>
            <span className="heritage-icon">
              <Icon size={21} aria-hidden />
            </span>
            <div>
              <span className="ar-label">{label}</span>
              <strong>{title}</strong>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
