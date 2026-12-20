"use client";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { MobileHeader } from "./mobile/MobileHeader";
import { Call, Emblem } from "./Shared";
import { usePlayer } from "../player/PlayerProvider";
import { featureFlags } from "@/src/content/flags";
import { usePathname } from "next/navigation";
const links = [
  ["/", "Listen Live"],
  ["/lineup", "Programs"],
  ["/tune-in", "Tune In"],
  ["/about", "Our Story"],
  ["/requests", "Requests"],
  ...(featureFlags.stations ? [["/stations", "Sister Stations"]] : []),
];
function subscribeToScroll(update: () => void) {
  window.addEventListener("scroll", update, { passive: true });
  return () => window.removeEventListener("scroll", update);
}

export function RadioHeader() {
  const scrolled = useSyncExternalStore(subscribeToScroll, () => window.scrollY > 0, () => false);
  return (
    <div className="radio-header" data-scrolled={scrolled}>
      <DesktopHeader />
      <MobileHeader />
    </div>
  );
}

function DesktopHeader() {
  const path = usePathname();
  const player = usePlayer();
  return (
    <header className="hidden lg:block">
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
                if (href === "/") player.play();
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
