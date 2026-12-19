"use client";
import Link from "next/link";
import { Call, Emblem } from "./Shared";
import { useCasterDock } from "../player/CasterDock";
import { featureFlags } from "@/src/content/flags";
import { usePathname } from "next/navigation";
const links = [
  ["/", "Listen Live"],
  ["/lineup", "Lineup"],
  ["/tune-in", "Tune In"],
  ["/about", "Our Story"],
  ["/requests", "Requests"],
  ...(featureFlags.stations ? [["/stations", "Sister Stations"]] : []),
];
export function RadioHeader() {
  const path = usePathname();
  const dock = useCasterDock();
  return (
    <header className="ar-wrap hidden lg:block">
      <div className="ar-nav">
        <Link href="/" className="flex gap-3 items-center mr-auto">
          <Emblem />
          <strong>
            Anchor Radio<small className="block">106.9 FM · Bohol</small>
          </strong>
        </Link>
        <nav className="ar-links">
          {links.map(([href, label]) => (
            <Link
              href={href}
              key={href}
              aria-current={path === href ? "page" : undefined}
              onNavigate={() => {
                if (href === "/") dock.setOpen(true);
              }}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Call />
      </div>
    </header>
  );
}
