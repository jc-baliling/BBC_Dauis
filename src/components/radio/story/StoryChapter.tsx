import Image from "next/image";
import { Megaphone } from "lucide-react";
import { story, type Chapter } from "@/src/content/story";
import { StoryListenButton } from "./StoryListenButton";
import campus from "../../../../public/images/ministry-campus.jpg";
import studio from "../../../../public/images/ministry-radio.jpg";
import congregation from "../../../../public/images/hero-congregation.jpg";
const photos = {
  "ministry-campus": campus,
  "ministry-radio": studio,
  "hero-congregation": congregation,
};
export function StoryChapter({
  variant,
  number,
  label,
  title,
  paragraphs,
  image,
  alt,
  caption,
}: Chapter) {
  const feature = variant === "feature",
    id = "chapter-" + number;
  const photo = (
    <Image
      src={photos[image]}
      alt={alt}
      sizes={
        feature
          ? "100vw"
          : "(min-width:1024px) 408px, (min-width:672px) 592px, 100vw"
      }
      className={feature ? "w-full h-full object-cover" : undefined}
    />
  );
  const figure = (
    <figure className="lg:col-span-5">
      {photo}
      <figcaption>{caption}</figcaption>
    </figure>
  );
  return (
    <article
      aria-labelledby={id}
      className={
        "heritage-chapter " +
        (feature
          ? "heritage-feature ar-dark relative overflow-hidden"
          : "grid lg:grid-cols-12 gap-8 items-center " + variant)
      }
    >
      {feature ? (
        <div className="heritage-backdrop">{photo}</div>
      ) : variant === "image-left" ? (
        figure
      ) : null}
      <div className="heritage-text relative lg:col-span-7">
        <div className="ar-label">
          <span>{number}</span>
          {label}
        </div>
        <h3 id={id}>{title}</h3>
        <div className={feature ? "grid lg:grid-cols-2 gap-6" : "grid gap-4"}>
          {paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        {feature && (
          <div className="heritage-legacy">
            <div className="flex items-center gap-4">
              <span className="heritage-icon">
                <Megaphone size={20} aria-hidden />
              </span>
              <div>
                <strong>{story.legacy.name}</strong>
                {story.legacy.note}
              </div>
            </div>
            <StoryListenButton label={story.legacy.listen} />
          </div>
        )}
      </div>
      {variant === "text-left" && figure}
    </article>
  );
}
