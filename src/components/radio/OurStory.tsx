import { StoryMotion } from "./story/StoryMotion";
import { StoryHero } from "./story/StoryHero";
import { StoryChapters } from "./story/StoryChapters";
export function OurStory() {
  return (
    <StoryMotion>
      <StoryHero />
      <StoryChapters />
    </StoryMotion>
  );
}
