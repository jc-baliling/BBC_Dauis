import Image from "next/image";
import { story } from "@/src/content/story";
import portrait from "../../../../public/images/late_ptr.jpg";
export function MemorialFigure() {
  const { memorial } = story;
  return (
    <figure className="memorial lg:col-span-5">
      <Image
        src={portrait}
        alt={memorial.alt}
        priority
        sizes="(min-width:1024px) 435px, (min-width:480px) 440px, 100vw"
      />
      <figcaption>
        <span className="ar-label">{memorial.label}</span>
        <strong>{memorial.name}</strong>
        {memorial.note}
      </figcaption>
    </figure>
  );
}
