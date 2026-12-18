import type { Metadata } from "next";
import { LandingFooter } from "@/src/components/landing/LandingFooter";
import { ListenHero } from "@/src/components/listen/ListenHero";
import { ProgramsSection } from "@/src/components/listen/ProgramsSection";
import { TuneInCards } from "@/src/components/listen/TuneInCards";
import { OurStory } from "@/src/components/listen/OurStory";
import { ConnectHub } from "@/src/components/listen/ConnectHub";
import { ListenPage } from "@/src/components/listen/ListenPage";
import { facebook } from "@/src/content/radio";
import "./listen.css";

export const metadata: Metadata = {
  title: {
    absolute: "Listen Live – Anchor Radio 106.9FM | Bible Baptist Church Dauis",
  },
  description:
    "Stream Anchor Radio 106.9 FM from Bible Baptist Church in Dauis, Bohol. Listen to Christian music, Scripture preaching and Bible teaching, and explore the weekly schedule.",
};
const station = {
  "@context": "https://schema.org",
  "@type": "RadioStation",
  name: "Anchor Radio 106.9FM",
  broadcastFrequency: "106.9 FM",
  areaServed: "Bohol",
  telephone: "+639999622239",
  sameAs: facebook,
};
export default function Listen() {
  return (
    <ListenPage>
      <ListenHero />
      <ProgramsSection />
      <TuneInCards />
      <OurStory />
      <ConnectHub />
      <LandingFooter detailed />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(station) }}
      />
    </ListenPage>
  );
}
