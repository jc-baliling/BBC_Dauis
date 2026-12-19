import { Band, pageMeta } from "@/src/components/radio/Shared";
import { OurStory } from "@/src/components/radio/OurStory";

const title = "Our Story",
  description = "Sharing Christ-centered music and Scripture across Bohol.";
export const metadata = pageMeta(title, description);
export default function Page() {
  return (
    <>
      <Band title={title} description={description} />
      <OurStory />
    </>
  );
}
