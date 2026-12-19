"use client";
import { Play, Pause } from "lucide-react";
import { stationName, usePlayer } from "./PlayerProvider";

export function PlayPauseButton({ size = 48 }: { size?: 44 | 48 | 120 }) {
  const { status, toggle } = usePlayer();
  const active = status === "playing" || status === "loading";
  const Icon = active ? Pause : Play;
  return (
    <button type="button" className="ar-btn circle" aria-pressed={active}
      style={{ width: size, height: size, minHeight: size }}
      aria-label={active ? "Pause" : "Play " + stationName} onClick={toggle}>
      <Icon size={size === 120 ? 48 : 20} fill="currentColor" />
    </button>
  );
}
