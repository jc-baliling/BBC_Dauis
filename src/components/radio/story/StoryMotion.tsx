"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(useGSAP, ScrollTrigger);

export function StoryMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(
        {
          mobile: "(max-width:1023px)",
          desktop: "(min-width:1024px)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        ({ conditions }) => {
          if (conditions?.reduce) return;
          const mobile = conditions?.mobile;
          const enter = {
            opacity: 0,
            y: 16,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.08,
            clearProps: "opacity,transform",
          };
          if (root.current) {
            gsap
              .timeline()
              .from(".heritage-copy > *", enter)
              .from(".memorial", { ...enter, x: mobile ? 0 : 24 }, "<0.25");
            root.current
              .querySelectorAll(".milestones li, .heritage-chapter")
              .forEach((element) =>
                gsap.from(element, {
                  ...enter,
                  scrollTrigger: {
                    trigger: element,
                    start: "top 98%",
                    once: true,
                  },
                }),
              );
            gsap.fromTo(
              ".heritage-feature .heritage-backdrop",
              { y: -10 },
              {
                y: 10,
                ease: "none",
                scrollTrigger: {
                  trigger: ".heritage-feature",
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          }
        },
      );
      return () => media.revert();
    },
    { scope: root },
  );
  return (
    <div ref={root} className="heritage">
      {children}
    </div>
  );
}
