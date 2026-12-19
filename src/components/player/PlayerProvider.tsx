"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

export const stationName = "Anchor Radio 106.9FM";
export const stream = process.env.NEXT_PUBLIC_RADIO_STREAM_URL;
const delays = [1000, 3000, 6000];
type Status = "idle" | "loading" | "playing" | "paused" | "offline";
type Track = { title: string | null; artist: string | null };
const Player = createContext<{
  status: Status;
  everStarted: boolean;
  isPlaying: boolean;
  volume: number;
  volumeSupported: boolean;
  nowPlaying: Track | null;
  play(): void;
  pause(): void;
  stop(): void;
  toggle(): void;
  setVolume(value: number): void;
} | null>(null);

export function usePlayer() {
  const player = useContext(Player);
  if (!player) throw new Error("Missing PlayerProvider");
  return player;
}

function track(name: string, retries = 0) {
  window.dispatchEvent(new CustomEvent(name, { detail: { retries } }));
}

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null);
  const controls = useRef<{ play(): void; pause(stop?: boolean): void } | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [volume, saveVolume] = useState(0.8);
  const [volumeSupported, setSupported] = useState(false);
  const [nowPlaying, setTrack] = useState<Track | null>(null);
  const play = useCallback(() => controls.current?.play(), []);
  const pause = useCallback(() => controls.current?.pause(), []);

  const initialize = useCallback((element: HTMLAudioElement | null) => {
    audio.current = element;
    if (!element) return;
    try {
      element.volume = 0.5;
      if (element.volume === 0.5) {
        let initial = 0.8;
        try {
          const saved = localStorage.getItem("radio-volume");
          if (saved && +saved >= 0 && +saved <= 1) initial = +saved;
        } catch {}
        element.volume = initial;
        saveVolume(initial);
        setSupported(true);
      }
    } catch { /* Hardware volume only */ }
  }, []);

  useEffect(() => {
    const element = audio.current!;
    let wanted = false;
    let offline = false;
    let retries = 0;
    let generation = 0;
    let timer: number | undefined;
    function release() {
      generation++;
      window.clearTimeout(timer);
      timer = undefined;
      element.pause();
      element.removeAttribute("src");
      element.load();
    }

    function fail() {
      if (!wanted || offline || timer !== undefined) return;
      track("radio_error", retries);
      if (retries >= delays.length) {
        offline = true;
        release();
        setStatus("offline");
        return;
      }
      setStatus("loading");
      timer = window.setTimeout(connect, delays[retries++]);
    }

    function connect() {
      timer = undefined;
      offline = false;
      setStatus("loading");
      const attempt = ++generation;
      if (!stream?.startsWith("https://")) return fail();
      element.src = stream;
      element.play().catch(error => {
        if (generation === attempt && error.name !== "AbortError") fail();
      });
    }

    function start() {
      if (wanted && !offline) return;
      wanted = true;
      retries = 0;
      track("radio_play");
      connect();
    }
    function halt(stop = false) {
      if (wanted) track("radio_pause");
      wanted = false;
      offline = false;
      release();
      setStatus(stop ? "idle" : "paused");
    }
    function playing() {
      if (!wanted || offline || element.paused) return;
      window.clearTimeout(timer);
      timer = undefined;
      retries = 0;
      setStatus("playing");
    }
    function waiting() {
      if (wanted && !offline) setStatus("loading");
    }
    function interrupted() {
      if (wanted && !offline && element.paused && !element.error && timer === undefined) halt();
    }
    function online() {
      if (wanted && offline) connect();
    }
    controls.current = { play: start, pause: halt };
    const events = { playing, waiting, pause: interrupted, error: fail, stalled: fail, ended: fail };
    for (const [name, handler] of Object.entries(events)) element.addEventListener(name, handler);
    window.addEventListener("online", online);
    navigator.mediaSession?.setActionHandler("play", play);
    navigator.mediaSession?.setActionHandler("pause", pause);
    return () => {
      controls.current = null;
      for (const [name, handler] of Object.entries(events)) element.removeEventListener(name, handler);
      window.removeEventListener("online", online);
      navigator.mediaSession?.setActionHandler("play", null);
      navigator.mediaSession?.setActionHandler("pause", null);
      if (wanted) release();
    };
  }, [play, pause]);

  const listened = useRef(false);
  useEffect(() => {
    if (status !== "playing") return;
    const controller = new AbortController();
    async function refresh() {
      if (document.visibilityState !== "visible") return;
      let data = null;
      try {
        const response = await fetch("/api/radio/now-playing", { signal: controller.signal });
        if (response.ok) data = await response.json();
      } catch {}
      if (!controller.signal.aborted) setTrack(data);
    }
    void refresh();
    document.addEventListener("visibilitychange", refresh);
    const interval = window.setInterval(refresh, 20000);
    const milestone = window.setTimeout(() => {
      if (listened.current) return;
      listened.current = true;
      try {
        if (sessionStorage.getItem("radio-listened")) return;
        sessionStorage.setItem("radio-listened", "1");
      } catch {}
      track("radio_listen_30s");
    }, 30000);
    return () => {
      controller.abort();
      document.removeEventListener("visibilitychange", refresh);
      window.clearInterval(interval);
      window.clearTimeout(milestone);
      setTrack(null);
    };
  }, [status]);

  useEffect(() => {
    if (!navigator.mediaSession || typeof MediaMetadata === "undefined") return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: nowPlaying?.title || stationName,
      artist: stationName,
      artwork: [{ src: "/images/anchor-radio-emblem.png", type: "image/png" }],
    });
    navigator.mediaSession.playbackState = status === "playing" ? "playing" : status === "paused" ? "paused" : "none";
  }, [nowPlaying, status]);

  function setVolume(value: number) {
    if (!volumeSupported || !audio.current) return;
    audio.current.volume = value;
    saveVolume(value);
    try { localStorage.setItem("radio-volume", String(value)); } catch {}
  }

  return (
    <Player.Provider value={{
      status, isPlaying: status === "playing", everStarted: status !== "idle",
      volume, volumeSupported, nowPlaying, play, pause, setVolume,
      toggle: status === "playing" || status === "loading" ? pause : play,
      stop: () => controls.current?.pause(true),
    }}>
      {children}
      <audio ref={initialize} preload="none" />
    </Player.Provider>
  );
}
