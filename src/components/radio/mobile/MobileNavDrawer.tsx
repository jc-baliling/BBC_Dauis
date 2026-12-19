"use client";
import Link from "next/link";
import { menu } from "./links";
import { useCasterDock } from "../../player/CasterDock";
export function MobileNavDrawer({ close }: { close: () => void }) {
  const dock = useCasterDock();
  return (
    <nav className="ar-wrap" aria-label="Radio navigation">
      {menu.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          onNavigate={() => {
            close();
            if (href === "/") dock.setOpen(true);
          }}
        >
          {href === "/" ? "Listen Live" : label}
        </Link>
      ))}
    </nav>
  );
}
