import { telephone } from "@/src/content/contact";
import { FeaturedOnAir } from "@/src/components/radio/mobile/FeaturedOnAir";
import { StationDirectory } from "@/src/components/radio/mobile/StationDirectory";
import { station } from "@/src/content/radio";
import { ListenHero } from "@/src/components/radio/ListenHero";
import { ProgramsSection } from "@/src/components/radio/ProgramsSection";
import { TuneInCards } from "@/src/components/radio/TuneInCards";
import { ConnectHub } from "@/src/components/radio/ConnectHub";
import { pageMeta } from "@/src/components/radio/Shared";
const home = pageMeta(
  station.name,
  station.tagline +
    ". Stream live 24/7 from " +
    station.city +
    ". Explore the weekly lineup and send requests.",
);

const preview = {
  url: "https://www.anchor1069fm.org/images/anchor-radio-share.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: `${station.name} studio in ${station.city} — ${station.tagline}`,
};

export const metadata = {
  ...home,
  openGraph: {
    ...home.openGraph,
    url: "https://www.anchor1069fm.org/",
    siteName: station.name,
    type: "website" as const,
    images: [preview],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: home.title,
    description: home.description,
    images: [preview],
  },
};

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
