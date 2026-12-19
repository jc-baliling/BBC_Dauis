"use client";
import { Volume2 } from "lucide-react";
import { Slider } from "@base-ui/react/slider";
import { usePlayer } from "./PlayerProvider";

export function VolumeControl({ compact = false }: { compact?: boolean }) {
  const { volume, volumeSupported, setVolume } = usePlayer();
  if (!volumeSupported) return null;
  const percent = Math.round(volume * 100);
  return (
    <div className={compact ? "hidden lg:flex w-56 items-center gap-3" : "mt-4 flex items-center gap-3 border-t border-[var(--rule)] pt-2"}>
      <Volume2 size={20} aria-hidden />
      <Slider.Root className="flex-1" value={percent} onValueChange={v => setVolume(v / 100)}>
        <Slider.Control className="flex h-11 touch-none items-center cursor-pointer">
          <Slider.Track className="h-1 w-full rounded-full bg-[var(--rule)]">
            <Slider.Indicator className="rounded-full bg-[var(--blue)]" />
            <Slider.Thumb aria-label="Radio volume" className="size-4 rounded-full bg-[var(--blue)] focus-visible:outline-2 outline-offset-2" />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
      <span className="w-11 text-right text-sm tabular-nums">{percent}%</span>
    </div>
  );
}
