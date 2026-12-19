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
        Proclaiming Christ through music, preaching, and messages of
        hope reaching hearts across Bohol and beyond, 24/7.
      </p>
      <div className="lg:hidden">
        <ConsoleCardMobile />
      </div>
    </div>
  );
}
