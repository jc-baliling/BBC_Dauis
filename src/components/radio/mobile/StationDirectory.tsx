import Link from "next/link";
import { SectionLabel } from "../Shared";
import { directory } from "./links";
export function StationDirectory() {
  return (
    <section className="ar-soft">
      <div className="ar-wrap mobile-section">
        <div>
          <SectionLabel>Explore More</SectionLabel>
          <h2>Station Directory</h2>
        </div>
        <div className="mobile-directory">
          {directory.map(({ href, label, icon: Icon, caption }) => (
            <Link key={href} href={href}>
              <Icon size={24} aria-hidden />
              <strong>{label}</strong>
              {caption}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
