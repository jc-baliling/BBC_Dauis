import { siteUrl } from "@/src/content/site";
import { OurStory } from "@/src/components/radio/OurStory";
import { story } from "@/src/content/story";
import { station } from "@/src/content/radio";
import "./story.css";
const name = "Our Story – " + story.hero.title;
const title = name + " | " + station.name;
const description = story.section.summary;
export const metadata = {
  alternates: { canonical: "/about" },
  title,
  description,
  openGraph: {
    url: "/about",
    title,
    description,
    images: [{ url: "/images/ministry-radio.jpg", alt: story.chapters[1].alt }],
  },
};
export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name,
    description,
    publisher: { "@id": siteUrl + "/#station", "@type": "RadioStation", name: station.name },
  };
  return (
    <>
      <OurStory />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
