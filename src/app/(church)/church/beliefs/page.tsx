import type { Metadata } from "next";
import { BeliefsHero } from "@/src/components/church/beliefs/BeliefsHero";
import { ChapterIndex } from "@/src/components/church/beliefs/ChapterIndex";
import { ChapterSection } from "@/src/components/church/beliefs/ChapterSection";
import { InvitationBand } from "@/src/components/church/beliefs/InvitationBand";
import { FaithPage } from "@/src/components/church/beliefs/FaithPage";
import { LandingFooter } from "@/src/components/church/landing/LandingFooter";
import { chapters } from "@/src/content/beliefs";
import "./beliefs.css";

export const metadata: Metadata = {
  alternates: { canonical: "/church/beliefs" },
  title: {
    absolute:
      "What We Believe – Statement of Faith | Bible Baptist Church Dauis",
  },
  description:
    "Read the nine articles of faith of Bible Baptist Church in Dauis, Bohol, on the Scriptures, Jesus Christ, salvation, baptism and the local church.",
};
export default function Beliefs() {
  return (
    <FaithPage>
      <BeliefsHero />
      <div className="bounds">
        <div className="manuscript">
          <ChapterIndex />
          <div className="chapters">
            {chapters.map((chapter) => (
              <ChapterSection key={chapter.id} chapter={chapter} />
            ))}
          </div>
        </div>
      </div>
      <InvitationBand />
      <LandingFooter detailed />
    </FaithPage>
  );
}
