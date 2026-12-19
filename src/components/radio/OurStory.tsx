import team from "../../../public/images/ministry-radio.jpg";
import Image from "next/image";
import { historyText } from "@/src/content/radio";
import { Call, Credit } from "./Shared";
export function OurStory() {
  return (
    <div className="ar-wrap ar-section grid lg:grid-cols-2 gap-8">
      <div>
        <p>
          Broadcasting from Tagbilaran City to every town across Bohol, Anchor
          Radio 106.9FM shares Christ-centered music, Scripture preaching, and
          practical Bible teaching with families at home and Boholanos
          worldwide.
        </p>
        {!historyText.startsWith("[") && <p>{historyText}</p>}
        <Credit />
      </div>
      <div className="ar-box ar-dark">
        <h2>106.9 FM Stereo · Bohol</h2>
        <Call />
      </div>
      <Image
        src={team}
        alt="Anchor Radio team in the studio"
        sizes="(max-width: 1023px) 100vw, 1088px"
        className="lg:col-span-2 w-full h-auto rounded-3xl"
      />
    </div>
  );
}
