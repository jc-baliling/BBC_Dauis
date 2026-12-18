import Image from "next/image";
import { Play } from "lucide-react";
import { RadioCard } from "../landing/RadioCard";
import { ListenLiveButton } from "../player/ListenLiveButton";

export function ListenHero() {
  return (
    <section className="welcome">
      <Image className="station-backdrop" src="/img/listen-bg.webp" alt="" fill sizes="100vw" fetchPriority="low" />
      <div className="bounds pair">
        <div className="stack station-copy">
          <p className="tag">
            <span aria-hidden="true">● </span>On Air · 106.9 FM · Tagbilaran
            City
          </p>
          <h1>The best choice of sound christian music, streaming live.</h1>
          <p className="intro">
            The radio ministry of Bible Baptist Church in Dauis, broadcasting
            across Bohol on 106.9FM and streaming online for Boholanos anywhere
            in the world.
          </p>
          <div className="actions">
            <ListenLiveButton className="pill white">
              <Play fill="currentColor" />
              Listen Live
            </ListenLiveButton>
            <a className="pill outline-pill" href="#programs">
              Program Schedule
            </a>
          </div>
        </div>
        <div className="stack station-media">
          <span className="photo-frame">
            <Image
              src="/images/ministry-radio.jpg"
              alt="Anchor Radio team gathered around the studio mixing console"
              width={2048}
              height={1487}
              sizes="(min-width:1024px) 528px, 100vw"
              loading="eager"
              fetchPriority="high"
            />
          </span>
          <RadioCard detailed />
        </div>
      </div>
    </section>
  );
}
