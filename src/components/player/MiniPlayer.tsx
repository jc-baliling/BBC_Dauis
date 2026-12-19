"use client";
import { ChevronDown, ChevronUp, X } from "lucide-react";
import { useState } from "react";
import { Equalizer } from "./Equalizer";
import { Emblem } from "../radio/Shared";
import { stationName, usePlayer } from "./PlayerProvider";
import { PlayPauseButton } from "./PlayPauseButton";
import { PlayerStatusText } from "./PlayerStatusText";
import { VolumeControl } from "./VolumeControl";

export function MiniPlayer() {
  const { everStarted } = usePlayer();
  return everStarted ? <PlayerBar /> : null;
}

function PlayerBar() {
  const { stop, status } = usePlayer();
  const [compact, setCompact] = useState(false);
  const label = compact ? "Expand player" : "Minimize player";
  return (
    <div style={{ height: !compact && status === "offline" ? 100 : 60 }}>
      <aside className="radio-mini" aria-label="Radio player" data-compact={compact}>
        <div className="ar-wrap flex items-center gap-2 lg:gap-5">
          <button type="button" className="radio-resize" aria-expanded={!compact}
            aria-label={label} title={label} onClick={() => setCompact(!compact)}>
            {compact ? <><Equalizer />106.9 FM<ChevronUp size={18} /></> : <ChevronDown size={18} />}
          </button>
          {!compact && <>
          <div className="hidden sm:block"><Emblem /></div>
          <div className="min-w-0 flex-1">
            <strong className="block truncate text-sm">{stationName}</strong>
            <PlayerStatusText compact />
          </div>
          <VolumeControl compact />
          <PlayPauseButton size={44} />
          <button type="button" className="grid size-11 shrink-0 place-items-center cursor-pointer"
            aria-label="Stop radio and close player" onClick={stop}><X size={18} /></button>
          </>}
        </div>
      </aside>
    </div>
  );
}
