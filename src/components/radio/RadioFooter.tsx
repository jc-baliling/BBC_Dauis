import { Phone, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Credit, Emblem } from "@/src/components/radio/Shared";
import { ListenLiveButton } from "@/src/components/player/ListenLiveButton";
import { station, phoneLink } from "@/src/content/radio";

export async function RadioFooter() {
  "use cache";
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
            <Link href="/">Home</Link>
            <ListenLiveButton />
            <Link href="/lineup">Lineup</Link>
            <Link href="/tune-in">Tune In</Link>
            <Link href="/requests">Requests</Link>
            <Link href="/about">Our Story</Link>
          </nav>
        </div>
        <div className="ar-bottom">
          © {new Date().getFullYear()} {station.name}. Broadcasting from{" "}
          {station.city}.<br />
          <Credit />
        </div>
      </div>
    </footer>
  );
}
