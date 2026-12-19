"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { menu } from "./links";
import { useCasterDock } from "../../player/CasterDock";
export function MobileNavDrawer({ close }: { close: () => void }) {
  const path = usePathname();
  const dock = useCasterDock();
  return (
    <nav className="ar-wrap" aria-label="Radio navigation">
      {menu.map(({ href, label }) => (
        <Link
          key={href}
          aria-current={path === href ? "page" : undefined}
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
