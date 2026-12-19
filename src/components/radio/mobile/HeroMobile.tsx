import { station } from "@/src/content/radio";
import { ConsoleCardMobile } from "./ConsoleCardMobile";
export function HeroMobile({ children }: { children: React.ReactNode }) {
  return (
    <div className="contents">
      <span className="ar-chip">
        <i />
        <span className="lg:hidden">Live · {station.frequency} · Bohol</span>
        <span className="hidden lg:inline">
          Live Broadcast · {station.frequency} · Tagbilaran City
        </span>
      </span>
      {children}
      <p>
        {station.tagline}
        <span className="lg:hidden">
          {" "}
          — Christ-centered songs and Scripture preaching 24/7.
        </span>
        <span className="hidden lg:inline">
          , broadcasting Christ-centered songs, Scripture preaching, and
          uplifting programs across the island and 24/7 online.
        </span>
      </p>
      <div className="lg:hidden">
        <ConsoleCardMobile />
      </div>
    </div>
  );
}
