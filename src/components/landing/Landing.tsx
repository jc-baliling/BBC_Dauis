"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Landing({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const reveal = {
          opacity: 0,
          y: 16,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.08,
          clearProps: "opacity,transform",
        };
        gsap.from(".opening > *, .broadcast > *", reveal);
        root.current
          ?.querySelectorAll("section:not(.welcome)")
          .forEach((section) => {
            const cards = section.querySelectorAll(
              ".pair > *, .split:not(.timetable *), .ministry-tiles article",
            );
            gsap.from(cards, {
              ...reveal,
              scrollTrigger: { trigger: section, start: "top 92%", once: true },
            });
          });
        root.current
          ?.querySelectorAll<HTMLElement>("[data-count]")
          .forEach((tile) => {
            gsap.fromTo(
              tile,
              { textContent: 0 },
              {
                textContent: Number(tile.dataset.count),
                duration: 1,
                snap: { textContent: 1 },
                scrollTrigger: { trigger: tile, once: true },
              },
            );
          });
      });
      return () => media.revert();
    },
    { scope: root },
  );
  return (
    <div className="landing" ref={root}>
      {children}
    </div>
  );
}
