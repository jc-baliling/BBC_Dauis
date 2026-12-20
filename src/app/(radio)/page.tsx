import { siteUrl } from "@/src/content/site";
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
  "/",
  station.name,
  station.name + " - " + station.tagline +
    ". Listen live 24/7 from " + station.city + ", Philippines, for Christian music and Bible preaching.",
);

const preview = {
  url: siteUrl + "/images/anchor-share-final.jpg",
  width: 2048,
  height: 2048,
  type: "image/jpeg",
  alt: `${station.name} logo on a blue background`,
};

export const metadata = {
  ...home,
  openGraph: {
    ...home.openGraph,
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
    "@id": siteUrl + "/#station",
    url: siteUrl + "/",
    slogan: station.tagline,
    description: home.description,
    logo: siteUrl + "/images/anchor-radio-emblem.png",
    image: preview.url,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dauis",
      addressRegion: "Bohol",
      addressCountry: "PH",
    },
    subjectOf: {
      "@type": "AboutPage",
      url: siteUrl + "/about",
    },
    "@reverse": {
      broadcaster: {
        "@type": "BroadcastService",
        name: station.name,
        broadcastFrequency: station.frequency,
        url: siteUrl + "/tune-in",
      },
    },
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
