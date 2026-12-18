import Image from "next/image";
import { Play } from "lucide-react";
import { ListenLiveButton } from "../player/ListenLiveButton";
import { church as c } from "@/src/content/landing";
export function RadioCard() {
  return (
    <div className="station card">
      <Image
        src="/images/anchor-radio-emblem.png"
        width={56}
        height={56}
        alt=""
      />
      <div>
        <p className="kicker">{c.frequency}</p>
        <h2>{c.station}</h2>
      </div>
      <ListenLiveButton className="pill">
        <Play fill="currentColor" />
        {c.listen}
      </ListenLiveButton>
    </div>
  );
}
