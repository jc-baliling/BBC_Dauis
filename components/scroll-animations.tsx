"use client";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { registerGSAP } from "@/lib/gsap";

registerGSAP();
export function ScrollAnimations({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => { const frame = window.requestAnimationFrame(() => setHydrated(true)); return () => window.cancelAnimationFrame(frame); }, []);
  useGSAP(() => {
    if (!hydrated) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const heroItems = gsap.utils.toArray<HTMLElement>(".hero-copy > *, .page-hero .container > *");
      gsap.fromTo(heroItems, { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.08, ease: "power3.out" });
      gsap.utils.toArray<HTMLElement>(".content-section").forEach((section) => gsap.fromTo(section, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 85%", once: true } }));
    });
    return () => media.revert();
  }, { scope: root, dependencies: [hydrated], revertOnUpdate: true });
  return <div ref={root}>{children}</div>;
}
