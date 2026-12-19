"use client";
import { stream, usePlayer } from "./PlayerProvider";

export function PlayerStatusText({ compact = false }: { compact?: boolean }) {
  const { status, nowPlaying } = usePlayer();
  const message = {
    idle: "Ready to stream 24/7",
    loading: "Connecting…",
    playing: nowPlaying?.title ? [nowPlaying.title, nowPlaying.artist].filter(Boolean).join(" — ") : "Playing 106.9FM Live",
    paused: "Paused. Press play to rejoin the live broadcast.",
    offline: "We are off air right now. Please try again shortly.",
  }[status];
  return (
    <div aria-live="polite" className="text-[13px] leading-5 text-[var(--sub)]">
      <span title={message} className={compact || status === "playing" ? "block truncate" : "block"}>{message}</span>
      {status === "offline" && stream?.startsWith("https://") &&
        <a className="block underline" href={stream} target="_blank" rel="noopener noreferrer">Open the stream directly</a>}
    </div>
  );
}
