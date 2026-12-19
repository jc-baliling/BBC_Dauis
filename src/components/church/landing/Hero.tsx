import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { TrackedLink } from "@/components/tracked-link";
import { church as c } from "@/src/content/landing";
import { RadioCard } from "./RadioCard";
export function Hero() {
  return (
    <section className="welcome">
      <div className="bounds">
        <div className="pair">
          <div className="stack opening">
            <p className="tag">{c.badge}</p>
            <h1>{c.heading}</h1>
            <p className="intro">{c.introduction}</p>
            <div className="actions">
              <TrackedLink
                className="pill white"
                href="/church/visit"
                event="plan_visit_click"
              >
                {c.visit}
                <ArrowRight />
              </TrackedLink>
              <a className="pill outline-pill" href="#schedule">
                {c.schedule}
              </a>
            </div>
          </div>
          <div className="stack broadcast">
            <span className="photo-frame">
              <Image
                src="/images/hero-congregation.jpg"
                width={2048}
                height={1134}
                sizes="(min-width:1024px) 528px, (min-width:800px) 736px, calc(100vw - 36px)"
                loading="eager"
                fetchPriority="high"
                alt={c.photo}
              />
            </span>
            <RadioCard />
          </div>
        </div>
      </div>
    </section>
  );
}
