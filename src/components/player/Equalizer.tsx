"use client";

import { usePlayer } from "./PlayerProvider";

export function Equalizer() {
  const { isPlaying } = usePlayer();
  if (!isPlaying) return null;
  return (
    <span className="radio-levels" aria-hidden="true">
      {[0.68, 0.43, 0.57, 0.38, 0.61].map((duration, index) => (
        <i key={index} style={{ animationDuration: duration + "s", animationDelay: -index * 0.17 + "s" }} />
      ))}
    </span>
  );
}

