import Image from "next/image";
import { hotline, phoneLink } from "@/src/content/radio";
export function OurStory() {
  return (
    <section>
      <div className="bounds pair">
        <div className="stack">
          <div>
            <p className="kicker">Our Story</p>
            <h2>Sharing Christ-centered music and Scripture across Bohol.</h2>
          </div>
          <p>
            Broadcasting from Tagbilaran City to every town across Bohol, Anchor
            Radio 106.9FM is the broadcast outreach of Bible Baptist Church in
            Dauis.
          </p>
          <p>
            Our mission is to share Christ-centered music, Scripture preaching,
            and practical Bible teaching with families at home and Boholanos
            worldwide.
          </p>
        </div>
        <div className="stack station-media">
          <div className="split frequency">
            <div>
              <p className="kicker">Frequency</p>
              <strong>106.9</strong>FM Stereo · Bohol
            </div>
            <div>
              <p className="kicker">Radio Hotline</p>
              <a href={phoneLink}>{hotline}</a>
            </div>
          </div>
          <span className="photo-frame">
            <Image
              src="/images/ministry-media.jpg"
              width={2048}
              height={1536}
              sizes="(min-width:1024px) 528px, 100vw"
              alt="The church media team setting up studio lighting"
            />
          </span>
        </div>
      </div>
    </section>
  );
}
