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
      media.add(
        {
          mobile: "(max-width:1023px)",
          desktop: "(min-width:1024px)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        ({ conditions }) => {
          if (conditions?.reduce) return;
          const mobile = conditions?.mobile;
          const reveal = {
            opacity: 0,
            y: 16,
            duration: mobile ? 0.5 : 0.6,
            ease: "power3.out",
            stagger: 0.08,
            clearProps: "opacity,transform",
          };
          if (root.current?.querySelector(".station-copy")) {
            const tl = gsap
              .timeline()
              .from(
                ".station-copy > .contents > :is(.ar-chip,h1,p), .station-copy > .lg\\:flex",
                reveal,
              );
            tl.from(
              mobile ? ".mobile-console" : ".ar-stage .ar-deck",
              { ...reveal, x: mobile ? 0 : 32, y: mobile ? 16 : 0 },
              "<0.35",
            );
          }
          root.current
            ?.querySelectorAll(".mobile-section")
            .forEach((section) => {
              if (mobile)
                gsap.from(section, {
                  ...reveal,
                  scrollTrigger: {
                    trigger: section,
                    start: "top 95%",
                    once: true,
                  },
                });
            });
          for (const selector of [".program-grid", ".tune-grid"]) {
            const grid = root.current?.querySelector(selector);
            if (grid && grid.getClientRects().length)
              gsap.from(grid.children, {
                ...reveal,
                scrollTrigger: { trigger: grid, start: "top 95%", once: true },
              });
          }
        },
      );
      return () => media.revert();
    },
    { scope: root },
  );
  return (
    <div ref={root} className="ar-page">
      {children}
    </div>
  );
}
