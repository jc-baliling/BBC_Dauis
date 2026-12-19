"use client";
import { usePathname } from "next/navigation";
import { featureFlags } from "@/src/content/flags";
import { Phone, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Credit, Emblem } from "@/src/components/radio/Shared";
import { PlayLiveButton } from "@/src/components/player/PlayLiveButton";
import { station, phoneLink } from "@/src/content/radio";

export function FooterContent({ year }: { year: number }) {
  const path = usePathname();
  const current = (href: string) => (path === href ? "page" : undefined);
  return (
    <footer>
      <div className="ar-wrap">
        <div className="grid lg:grid-cols-3 gap-4 lg:gap-10">
          <div>
            <div className="flex items-center gap-3">
              <Emblem size={36} />
              <div>
                <b>{station.name}</b>
                <br />
                {station.city}
              </div>
            </div>
            <p className="hidden lg:block">
              {station.tagline}, on the air across Bohol and streaming 24/7
              worldwide.
            </p>
          </div>
          <div className="ar-contact">
            <b className="hidden lg:block">Studio Contact</b>
            <a href={phoneLink}>
              <Phone size={16} aria-hidden />
              <span className="hidden lg:inline">Studio Hotline</span>
              {station.hotline}
            </a>
            <a
              href={station.facebook}
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
          <nav aria-label="Station links" className="ar-footer-links">
            <b className="hidden lg:block">Station Links</b>
            <Link href="/" aria-current={current("/")}>
              Home
            </Link>
            <PlayLiveButton>Listen Live</PlayLiveButton>
            <Link href="/lineup" aria-current={current("/lineup")}>
              Lineup
            </Link>
            <Link href="/tune-in" aria-current={current("/tune-in")}>
              Tune In
            </Link>
            <Link href="/requests" aria-current={current("/requests")}>
              Requests
            </Link>
            <Link href="/about" aria-current={current("/about")}>
              Our Story
            </Link>
            {featureFlags.stations && (
              <Link href="/stations" aria-current={current("/stations")}>
                Sister Stations
              </Link>
            )}
          </nav>
        </div>
        <div className="ar-bottom">
          © {year} {station.name}. Broadcasting from {station.city}.<br />
          <Credit />
        </div>
      </div>
    </footer>
  );
}
