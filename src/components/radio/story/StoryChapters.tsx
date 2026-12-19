import { story } from "@/src/content/story";
import { SectionLabel } from "../Shared";
import { StoryChapter } from "./StoryChapter";
export function StoryChapters() {
  const { section, chapters } = story;
  return (
    <section
      className="ar-wrap"
      id="story-chapters"
      aria-labelledby="heritage-title"
    >
      <div className="heritage-heading">
        <div>
          <SectionLabel>{section.label}</SectionLabel>
          <h2 id="heritage-title">{section.title}</h2>
        </div>
        <p>{section.summary}</p>
      </div>
      {chapters.map((chapter) => (
        <StoryChapter key={chapter.number} {...chapter} />
      ))}
    </section>
  );
}
