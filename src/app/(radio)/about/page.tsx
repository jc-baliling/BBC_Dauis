import { OurStory } from "@/src/components/radio/OurStory";
import { story } from "@/src/content/story";
import { station } from "@/src/content/radio";
import "./story.css";
const name = "Our Story – " + story.hero.title;
const title = name + " | " + station.name;
const description = story.section.summary;
export const metadata = {
  title,
  description,
  openGraph: {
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
    publisher: { "@type": "RadioStation", name: station.name },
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
