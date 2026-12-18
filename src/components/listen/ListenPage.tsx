"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ListenPage({ children }: { children: React.ReactNode }) {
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
        gsap
          .timeline()
          .from(".station-copy > *", reveal)
          .from(".welcome .station-media > *", { ...reveal, opacity: 0.15 }, "<0.35");
        for (const selector of [".program-grid", ".tune-grid"]) {
          const grid = root.current?.querySelector(selector);
          if (grid)
            gsap.from(grid.children, {
              ...reveal,
              scrollTrigger: { trigger: grid, start: "top 95%", once: true },
            });
        }
      });
      return () => media.revert();
    },
    { scope: root },
  );
  return (
    <div ref={root} className="landing listen-page">
      {children}
    </div>
  );
}
