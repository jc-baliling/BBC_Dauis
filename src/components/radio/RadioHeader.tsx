"use client";
import Link from "next/link";
import { Call, Emblem } from "./Shared";
import { useCasterDock } from "../player/CasterDock";
import { tabs } from "./mobile/links";
export function RadioHeader() {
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
          {tabs.map(({ href, label }) => (
            <Link
              href={href}
              key={href}
              onNavigate={() => {
                if (href === "/") dock.setOpen(true);
              }}
            >
              {href === "/" ? "Listen Live" : label}
            </Link>
          ))}
        </nav>
        <Call />
      </div>
    </header>
  );
}
