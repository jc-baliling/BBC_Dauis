"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Pause, Play, Radio, X } from "lucide-react";
import { trackChurchEvent } from "@/lib/analytics";

type PlayerState = "idle" | "loading" | "playing" | "paused" | "offline";
type PlayerContextValue = { state: PlayerState; title: string; volume: number; started: boolean; toggle: () => Promise<void>; setVolume: (value: number) => void; close: () => void };
const PlayerContext = createContext<PlayerContextValue | null>(null);
export function usePlayer() { const value = useContext(PlayerContext); if (!value) throw new Error("usePlayer must be used within PlayerProvider"); return value; }

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const retries = useRef(0);
  const [state, setState] = useState<PlayerState>("idle");
  const [volume, setVolumeValue] = useState(0.8);
  const [started, setStarted] = useState(false);
  const [title, setTitle] = useState("Anchor Radio 106.9FM");
  useEffect(() => {
    const player = new Audio(); player.preload = "none"; player.volume = 0.8; audio.current = player;
    player.addEventListener("playing", () => { retries.current = 0; setState("playing"); });
    player.addEventListener("pause", () => setState((s) => s === "offline" ? s : "paused"));
    const recover = () => { if (retries.current < 3) { retries.current += 1; const url = process.env.NEXT_PUBLIC_RADIO_STREAM_URL; if (url) { player.src = `${url}${url.includes("?") ? "&" : "?"}t=${Date.now()}`; void player.play().catch(() => recover()); } } else { setState("offline"); } };
    player.addEventListener("error", recover); player.addEventListener("stalled", recover);
    return () => { player.pause(); player.removeAttribute("src"); player.load(); audio.current = null; };
  }, []);
  useEffect(() => { if (state !== "playing") return; const refresh = () => fetch("/api/radio/now-playing").then(r => r.ok ? r.json() : null).then(data => { if (data?.title) setTitle(data.title); }).catch(() => {}); void refresh(); const timer = window.setInterval(refresh, 25000); return () => window.clearInterval(timer); }, [state]);
  const toggle = useCallback(async () => { const player = audio.current; if (!player) return; if (state === "playing" || state === "loading") { player.pause(); return; } const url = process.env.NEXT_PUBLIC_RADIO_STREAM_URL; if (!url) { setState("offline"); return; } retries.current = 0; setStarted(true); setState("loading"); trackChurchEvent("radio_play"); player.src = `${url}${url.includes("?") ? "&" : "?"}t=${Date.now()}`; try { await player.play(); } catch { setState("offline"); } }, [state]);
  useEffect(() => { if (!("mediaSession" in navigator)) return; navigator.mediaSession.metadata = new MediaMetadata({ title, artist: "Anchor Radio", album: "Anchor Radio 106.9FM" }); navigator.mediaSession.playbackState = state === "playing" ? "playing" : "paused"; try { navigator.mediaSession.setActionHandler("play", () => void toggle()); navigator.mediaSession.setActionHandler("pause", () => audio.current?.pause()); } catch { /* Browser support varies. */ } }, [state, title, toggle]);
  const setVolume = (value: number) => { setVolumeValue(value); if (audio.current) audio.current.volume = value; };
  const close = () => { audio.current?.pause(); setStarted(false); setState("paused"); };
  return <PlayerContext.Provider value={{ state, title, volume, started, toggle, setVolume, close }}>{children}{started && <aside className="mini-player" aria-label="Radio player"><button className="mini-play" onClick={() => void toggle()} aria-label={state === "playing" ? "Pause radio" : "Play radio"}>{state === "playing" ? <Pause/> : <Play/>}</button><Radio/><span><b>Anchor Radio 106.9FM</b><small>{state === "offline" ? "We are off air right now." : title}</small></span><button className="mini-close" aria-label="Close player" onClick={close}><X/></button></aside>}</PlayerContext.Provider>;
}
