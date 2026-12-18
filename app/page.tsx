import { Hero } from "@/src/components/landing/Hero";
import { ScheduleTabs } from "@/src/components/landing/ScheduleTabs";
import { FirstTimeGuide } from "@/src/components/landing/FirstTimeGuide";
import { MinistriesBento } from "@/src/components/landing/MinistriesBento";
import { MissionsStats } from "@/src/components/landing/MissionsStats";
import { GospelCard } from "@/src/components/landing/GospelCard";
import { VisitHub } from "@/src/components/landing/VisitHub";
import { LandingFooter } from "@/src/components/landing/LandingFooter";
import { Landing } from "@/src/components/landing/Landing";
import "./landing.css";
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
