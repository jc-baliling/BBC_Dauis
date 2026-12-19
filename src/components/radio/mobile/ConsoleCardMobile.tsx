import { Equalizer } from "../../player/Equalizer";
import { PlayerStatusText } from "../../player/PlayerStatusText";
import { VolumeControl } from "../../player/VolumeControl";
import Image from "next/image";
import { existsSync } from "node:fs";

import { station } from "@/src/content/radio";
import team from "../../../../public/images/ministry-radio.jpg";
import { Emblem } from "../Shared";
import { PlayLiveButton } from "../../player/PlayLiveButton";
export function ConsoleCardMobile() {
  return (
    <div className="mobile-console">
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
          <div className="relative shrink-0"><Emblem size={44} /><Equalizer /></div>
          <div className="min-w-0 flex-1">
            <strong>Anchor Radio Live</strong>
            <PlayerStatusText />
          </div>
        </div>
        <PlayLiveButton controls className="ar-btn" />
        <VolumeControl />
      </div>
    </div>
  );
}
