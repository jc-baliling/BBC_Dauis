import { telephone } from "@/src/content/contact";
import { FeaturedOnAir } from "@/src/components/radio/mobile/FeaturedOnAir";
import { StationDirectory } from "@/src/components/radio/mobile/StationDirectory";
import { station } from "@/src/content/radio";
import { ListenHero } from "@/src/components/radio/ListenHero";
import { ProgramsSection } from "@/src/components/radio/ProgramsSection";
import { TuneInCards } from "@/src/components/radio/TuneInCards";
import { ConnectHub } from "@/src/components/radio/ConnectHub";
import { pageMeta } from "@/src/components/radio/Shared";
export const metadata = pageMeta(
  station.name,
  station.tagline +
    ". Stream live 24/7 from " +
    station.city +
    ". Explore the weekly lineup and send requests.",
);

export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "RadioStation",
    name: station.name,
    broadcastFrequency: station.frequency,
    areaServed: "Bohol",
    telephone,
    sameAs: station.facebook,
  };
  return (
    <>
      <ListenHero />
      <div className="lg:hidden">
        <FeaturedOnAir />
        <StationDirectory />
      </div>
      <div className="hidden lg:block">
        <ProgramsSection />
        <TuneInCards />
        <ConnectHub />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
