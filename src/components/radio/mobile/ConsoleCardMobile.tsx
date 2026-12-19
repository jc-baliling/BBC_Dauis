import Image from "next/image";
import { existsSync } from "node:fs";
import { Play } from "lucide-react";
import { station } from "@/src/content/radio";
import team from "../../../../public/images/ministry-radio.jpg";
import { Emblem } from "../Shared";
import { ListenLiveButton } from "../../player/ListenLiveButton";
export function ConsoleCardMobile({
  mode = "caster-dock",
}: {
  mode?: "caster-dock";
}) {
  return (
    <div className="mobile-console" data-mode={mode}>
      <div className="mobile-frequency">
        <Image
          src={
            existsSync("public/images/console.jpg")
              ? "/images/console.jpg"
              : team
          }
          fill
          sizes="(min-width:672px) 632px, 100vw"
          alt="Anchor Radio broadcast studio"
        />
        <strong>{station.frequency}</strong>
        <span className="ar-chip">Stereo</span>
      </div>
      <div className="mobile-controls">
        <div className="flex items-center gap-4">
          <Emblem size={44} />
          <div>
            <strong>Anchor Radio Live</strong>
            <div>Ready to stream 24/7</div>
          </div>
        </div>
        <ListenLiveButton className="ar-btn">
          <Play size={19} fill="currentColor" />
          Play Live Radio
        </ListenLiveButton>
      </div>
    </div>
  );
}
