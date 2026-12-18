"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(useGSAP, ScrollTrigger);
export function FaithPage({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const reveal = {
          opacity: 0,
          y: 14,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.08,
          clearProps: "opacity,transform",
        };
        gsap.from(".faith-hero .stack > *", reveal);
        root.current
          ?.querySelectorAll(".chapters section")
          .forEach((section) => {
            gsap.from(section.querySelectorAll("header, article, li"), {
              ...reveal,
              scrollTrigger: { trigger: section, start: "top 95%", once: true },
            });
          });
      });
      return () => media.revert();
    },
    { scope: root },
  );
  return (
    <div ref={root} className="landing faith-page">
      {children}
    </div>
  );
}
