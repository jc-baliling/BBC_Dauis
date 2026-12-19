"use client";
import { Play, Pause } from "lucide-react";
import { usePlayer } from "./PlayerProvider";

// Secondary calls to action only start playback. The hero and consoles toggle.
export function PlayLiveButton({ className, children, controls = false }: {
  className?: string; children?: React.ReactNode; controls?: boolean;
}) {
  const { status, play, toggle } = usePlayer();
  const active = controls && (status === "playing" || status === "loading");
  const Icon = active ? Pause : Play;
  return (
    <button type="button" className={className} onClick={controls ? toggle : play}
      aria-pressed={controls ? active : undefined}>
      {children ?? <>
        <span><Icon size={18} fill="currentColor" /></span>
        {active ? "Pause Live Radio" : "Play Live Radio"}
      </>}
    </button>
  );
}
