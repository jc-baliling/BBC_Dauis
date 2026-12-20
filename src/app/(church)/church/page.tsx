import { Hero } from "@/src/components/church/landing/Hero";
import { ScheduleTabs } from "@/src/components/church/landing/ScheduleTabs";
import { FirstTimeGuide } from "@/src/components/church/landing/FirstTimeGuide";
import { MinistriesBento } from "@/src/components/church/landing/MinistriesBento";
import { MissionsStats } from "@/src/components/church/landing/MissionsStats";
import { GospelCard } from "@/src/components/church/landing/GospelCard";
import { VisitHub } from "@/src/components/church/landing/VisitHub";
import { LandingFooter } from "@/src/components/church/landing/LandingFooter";
import { Landing } from "@/src/components/church/landing/Landing";
export const metadata = { alternates: { canonical: "/church" } };

export default function Home() {
  return (
    <Landing>
      <Hero />
      <section id="schedule">
        <div className="bounds pair">
          <ScheduleTabs />
          <FirstTimeGuide />
        </div>
      </section>
      <MinistriesBento />
      <section>
        <div className="bounds pair">
          <MissionsStats />
          <GospelCard />
        </div>
      </section>
      <VisitHub />
      <LandingFooter />
    </Landing>
  );
}
