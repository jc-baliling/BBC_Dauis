import Image from "next/image";
import { ArrowDown, BookOpen } from "lucide-react";
import { story } from "@/src/content/story";
import { MemorialFigure } from "./MemorialFigure";
import { MilestoneStrip } from "./MilestoneStrip";
import { StoryListenButton } from "./StoryListenButton";
import studio from "../../../../public/images/ministry-radio.jpg";
export function StoryHero() {
  const { hero } = story;
  return (
    <section className="heritage-hero ar-dark relative overflow-hidden">
      <Image
        src={studio}
        alt="Radio broadcast studio in Dauis, Bohol"
        priority
        sizes="100vw"
        className="heritage-backdrop"
      />
      <div className="ar-wrap relative">
        <div className="grid lg:grid-cols-12 items-center gap-8">
          <div className="heritage-copy lg:col-span-7">
            <span className="ar-chip">
              <BookOpen size={17} />
              {hero.pill}
            </span>
            <h1>{hero.title}</h1>
            <p>{hero.intro}</p>
            <div className="flex flex-col lg:flex-row gap-3">
              <StoryListenButton label={hero.listen} />
              <a className="ar-btn outline-btn" href="#story-chapters">
                <ArrowDown size={18} />
                {hero.journey}
              </a>
            </div>
          </div>
          <MemorialFigure />
        </div>
        <MilestoneStrip />
      </div>
    </section>
  );
}
