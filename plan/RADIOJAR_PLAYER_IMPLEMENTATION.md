# RadioJar Player – Implementation Brief (replaces the Caster.fm player)

The station now streams through **RadioJar**, and the owner has confirmed that the **HTTPS stream plays in a browser**:

```
https://stream.radiojar.com/1u7h896rtwpwv
```

A direct stream URL means the site can use its **own audio player** with the custom controls from the designs (play/pause, volume, live status, now-playing title, off-air message). **The Caster.fm bottom player bar is no longer used.**

**This file replaces `CASTER_PLAYER_IMPLEMENTATION.md`** and wins on anything about the radio player. Read it together with `ANCHOR_RADIO_SITE_DESIGN.md`, `ANCHOR_RADIO_MOBILE_DESIGN.md`, `OUR_STORY_PAGE_DESIGN.md` and `AGENTS.md` (read `globals.css` for the color scheme before styling; tokens only).

Stack: Next.js (App Router) + TypeScript, Tailwind CSS, shadcn/ui, GSAP, Supabase, Vercel.

---

## 1. What changes in the other files

| Earlier plan (Caster.fm) | Now (RadioJar) |
|---|---|
| `CasterDockProvider`, `CasterDock.tsx`, the sliding Caster bar | **Remove.** Replace with `PlayerProvider` (section 3) |
| `ListenLiveButton` calling `useCasterDock().setOpen(true)` | Rename to **`PlayLiveButton`**, calling `usePlayer().toggle()` or `play()`. One tap starts the audio, no second tap |
| Env vars `NEXT_PUBLIC_CASTER_PUBLIC_TOKEN`, `NEXT_PUBLIC_CASTER_CHANNEL_ID` | **Remove.** Use the RadioJar variables in section 2 |
| Console card: volume row removed, static status text only | **Restore** the volume row, live status and now-playing title (section 5) |
| Mobile: Caster bar above the tab bar | A slim **mini player** above the tab bar after the first play (section 5.3) |
| "Never fake Now Playing text" | Still true: show the **real** title from RadioJar, or the static fallback when none is available |
| Caster third-party widget script and backlinks | **Remove all of it.** No third-party script is loaded |

Update every mention in `ANCHOR_RADIO_SITE_DESIGN.md` (4.1 player behavior, 4.2 to 4.4 "opens the Caster bar", 4.7), `ANCHOR_RADIO_MOBILE_DESIGN.md` (sections 3.2, 3.7, 4, 9), and `OUR_STORY_PAGE_DESIGN.md` (section 5) to refer to this file. The "Live" tab, hero "Play Live Radio", "Tune In Tonight", "Listen Live on 106.9 FM" and every other Listen Live button now start or toggle playback directly.

---

## 2. Environment variables

`.env.local`, `.env.example`, and Vercel (Production and Preview):

```
NEXT_PUBLIC_RADIO_STREAM_URL=https://stream.radiojar.com/1u7h896rtwpwv
RADIOJAR_STATION_ID=1u7h896rtwpwv
```

- The stream URL must be **HTTPS**. An `http://` stream is blocked by browsers on an HTTPS site (mixed content). Never put the `http://` address in the code. If the HTTPS address ever stops working, contact RadioJar support. **Do not proxy the audio through Next.js or Vercel** (it is not built for long-running streams and would be slow and costly).
- Restart `npm run dev` after changing env files, and redeploy on Vercel after adding the variables.
- Remove the old `NEXT_PUBLIC_CASTER_*`, `RADIO_STATUS_URL` variables from code and docs.

---

## 3. `PlayerProvider` (single audio element for the whole site)

Mount **once** in the root layout so audio keeps playing when visitors change pages. Client component. Create the `<audio>` element in JSX (never `new Audio()` at module level; it breaks server rendering).

Behavior rules:
- `preload="none"`, **no autoplay**, and **no `crossOrigin` attribute** (it can break playback if the stream sends no CORS headers).
- Status: `idle | loading | playing | paused | offline`.
- **Live edge:** on every Play, set `audio.src` to the stream URL again, so the visitor always hears the live broadcast and not old buffered audio. On Pause, stop downloading: `audio.pause(); audio.removeAttribute("src"); audio.load();` so a paused tab does not keep using mobile data.
- **Failures:** on `error` or `stalled` while the visitor wants to play, retry up to **3 times** with delays of 1s, 3s and 6s (status stays `loading`). After that set `offline`. Reset the retry counter on `playing`. When the browser fires `online`, try again once if the status is `offline` and the visitor last pressed play.
- Ignore `AbortError` from `play()` (it happens when `src` is replaced quickly).
- **Volume:** default 0.8, saved in `localStorage` (wrapped in try/catch). **iOS Safari does not allow changing `audio.volume`.** Detect support once (`audio.volume = 0.5; supported = audio.volume === 0.5`) and expose `volumeSupported`. When it is false, hide the slider (the phone's hardware buttons control volume).
- Only one instance of the provider and one `<audio>` element on the site.
- **Media Session API** (lock screen and notification controls): set metadata (title = now-playing title or "Anchor Radio 106.9FM", artist "Anchor Radio 106.9FM", artwork = emblem) and action handlers for `play` and `pause`.
- Update `document.title` only on the Home page if wanted; do not change it on other pages.

Reference implementation (adapt names to the project, keep the behavior):

```tsx
"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

export type PlayerStatus = "idle" | "loading" | "playing" | "paused" | "offline";
type NowPlaying = { title: string | null; artist: string | null };

type PlayerContextValue = {
  status: PlayerStatus;
  isPlaying: boolean;
  volume: number;
  volumeSupported: boolean;
  nowPlaying: NowPlaying;
  everStarted: boolean;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  stop: () => void;
  setVolume: (v: number) => void;
};

const PlayerContext = createContext<PlayerContextValue | null>(null);
export const usePlayer = () => {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used inside PlayerProvider");
  return ctx;
};

const STREAM_URL = process.env.NEXT_PUBLIC_RADIO_STREAM_URL!;
const RETRY_DELAYS = [1000, 3000, 6000];

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const wantPlaying = useRef(false);
  const retries = useRef(0);
  const retryTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const [status, setStatus] = useState<PlayerStatus>("idle");
  const [everStarted, setEverStarted] = useState(false);
  const [volume, setVolumeState] = useState(0.8);
  const [volumeSupported, setVolumeSupported] = useState(true);
  const [nowPlaying, setNowPlaying] = useState<NowPlaying>({ title: null, artist: null });

  const connect = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    setStatus("loading");
    audio.src = STREAM_URL; // always join the live edge
    try {
      await audio.play();
    } catch (err) {
      if ((err as DOMException).name === "AbortError") return;
      fail();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fail = useCallback(() => {
    if (!wantPlaying.current) return;
    if (retries.current < RETRY_DELAYS.length) {
      const delay = RETRY_DELAYS[retries.current++];
      clearTimeout(retryTimer.current);
      retryTimer.current = setTimeout(connect, delay);
      setStatus("loading");
    } else {
      setStatus("offline");
    }
  }, [connect]);

  const play = useCallback(() => {
    wantPlaying.current = true;
    retries.current = 0;
    setEverStarted(true);
    void connect();
  }, [connect]);

  const pause = useCallback(() => {
    wantPlaying.current = false;
    clearTimeout(retryTimer.current);
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load(); // stop downloading while paused
    }
    setStatus("paused");
  }, []);

  const stop = useCallback(() => {
    pause();
    setStatus("idle");
    setEverStarted(false);
  }, [pause]);

  const toggle = useCallback(() => {
    if (status === "playing" || status === "loading") pause();
    else play();
  }, [status, play, pause]);

  const setVolume = useCallback((v: number) => {
    const value = Math.min(1, Math.max(0, v));
    setVolumeState(value);
    if (audioRef.current) audioRef.current.volume = value;
    try { localStorage.setItem("radio-volume", String(value)); } catch {}
  }, []);

  // Setup: volume support, saved volume, audio events, online retry
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.5;
    setVolumeSupported(audio.volume === 0.5);
    try {
      const saved = Number(localStorage.getItem("radio-volume"));
      if (!Number.isNaN(saved) && saved > 0) { audio.volume = saved; setVolumeState(saved); }
      else audio.volume = 0.8;
    } catch { audio.volume = 0.8; }

    const onPlaying = () => { retries.current = 0; setStatus("playing"); };
    const onWaiting = () => wantPlaying.current && setStatus("loading");
    const onFail = () => fail();
    const onOnline = () => { if (wantPlaying.current) { retries.current = 0; void connect(); } };

    audio.addEventListener("playing", onPlaying);
    audio.addEventListener("waiting", onWaiting);
    audio.addEventListener("error", onFail);
    audio.addEventListener("stalled", onFail);
    window.addEventListener("online", onOnline);
    return () => {
      audio.removeEventListener("playing", onPlaying);
      audio.removeEventListener("waiting", onWaiting);
      audio.removeEventListener("error", onFail);
      audio.removeEventListener("stalled", onFail);
      window.removeEventListener("online", onOnline);
      clearTimeout(retryTimer.current);
    };
  }, [fail, connect]);

  // Now playing: poll only while playing and the tab is visible
  useEffect(() => {
    if (status !== "playing") return;
    let cancelled = false;
    const load = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const res = await fetch("/api/radio/now-playing");
        if (!res.ok) return;
        const data: NowPlaying = await res.json();
        if (!cancelled) setNowPlaying(data);
      } catch {}
    };
    void load();
    const id = setInterval(load, 20000);
    return () => { cancelled = true; clearInterval(id); };
  }, [status]);

  // Media Session (lock screen controls)
  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: nowPlaying.title ?? "Anchor Radio 106.9FM",
      artist: nowPlaying.artist ?? "Anchor Radio 106.9FM",
      artwork: [{ src: "/images/anchor-radio-emblem.png", sizes: "512x512", type: "image/png" }],
    });
    navigator.mediaSession.setActionHandler("play", play);
    navigator.mediaSession.setActionHandler("pause", pause);
  }, [nowPlaying, play, pause]);

  return (
    <PlayerContext.Provider
      value={{ status, isPlaying: status === "playing", volume, volumeSupported, nowPlaying, everStarted, play, pause, toggle, stop, setVolume }}
    >
      {children}
      <audio ref={audioRef} preload="none" />
    </PlayerContext.Provider>
  );
}
```

Mount in `src/app/layout.tsx`: `<PlayerProvider>{children}</PlayerProvider>` (inside `<body>`, wrapping both route groups).

### 3.1 `PlayLiveButton`

```tsx
"use client";
import { usePlayer } from "./PlayerProvider";

export function PlayLiveButton({ className, children }: { className?: string; children?: React.ReactNode }) {
  const { toggle, isPlaying } = usePlayer();
  return (
    <button type="button" onClick={toggle} aria-pressed={isPlaying} className={className}>
      {children ?? (isPlaying ? "Pause Live Radio" : "Play Live Radio")}
    </button>
  );
}
```

Button labels follow the page designs ("Play Live Radio", "Listen Live 106.9 FM", "Tune In Tonight", "Listen Live on 106.9 FM"). They start playback when idle or paused. When already playing, keep the label and style but make the click **do nothing harmful**: either pause (toggle) for the main console button, or stay playing for secondary "Listen Live" links. Decide per component and document it in the code: **console and mini player toggle; all other Listen Live links call `play()` only.**

---

## 4. Now-playing API route

`src/app/api/radio/now-playing/route.ts` (server only). It calls RadioJar from the server, caches for 15 seconds, and returns a small clean object. The reference below assumes the response has `title` and `artist`. **That is not verified.** Before relying on it, run `curl https://www.radiojar.com/api/stations/1u7h896rtwpwv/now_playing/` (also from a server context), inspect the real JSON, and map the real field names.

```ts
const STATION_ID = process.env.RADIOJAR_STATION_ID;

export async function GET() {
  const empty = { title: null, artist: null };
  if (!STATION_ID || !/^[a-z0-9]+$/i.test(STATION_ID)) return Response.json(empty);

  try {
    const res = await fetch(
      `https://www.radiojar.com/api/stations/${STATION_ID}/now_playing/`,
      { next: { revalidate: 15 } }
    );
    if (!res.ok) throw new Error(`RadioJar ${res.status}`);
    const data = await res.json();
    return Response.json(
      { title: data.title ?? null, artist: data.artist ?? null },
      { headers: { "Cache-Control": "public, s-maxage=15, stale-while-revalidate=30" } }
    );
  } catch {
    return Response.json(empty); // the UI falls back to static text
  }
}
```

- If the title is empty, show the static fallback, never fake text.
- If the RadioJar response includes a "show", "program" or "image" field, keep them in the normalized object but do not show them until the owner approves.
- Do **not** call RadioJar from the browser (avoids CORS surprises and keeps the station ID out of client code).

---

## 5. UI that uses the player

All colors and sizes come from the existing tokens and the page specs. **Do not add colors.**

### 5.1 Console card (desktop, from `ANCHOR_RADIO_SITE_DESIGN.md` 4.1)
- White lower panel: station badge + **"Anchor Radio Live"**, a **status line**, a round 48px primary button (`Play`/`Pause` icon, `aria-label` "Play Anchor Radio 106.9FM" or "Pause", `aria-pressed`), and the **volume row** (`Volume2` icon, shadcn `Slider`, percent label with tabular numbers). Hide the volume row when `volumeSupported` is false.
- **Status line text:**

| Status | Text |
|---|---|
| idle | "Ready to stream 24/7" |
| loading | "Connecting…" |
| playing | the now-playing title (and artist if present), otherwise "Playing 106.9FM Live" |
| paused | "Paused. Press play to rejoin the live broadcast." |
| offline | "We are off air right now. Please try again shortly." plus a text link "Open the stream directly" to the stream URL (new tab, `rel="noopener noreferrer"`) |

- Put the status in a visually normal text element with `aria-live="polite"` so screen readers hear changes. Truncate long titles with an ellipsis and a `title` attribute.
- The hero big button **"Play Live Radio"** uses `PlayLiveButton`, with a pause label while playing.

### 5.2 Mobile console (from `ANCHOR_RADIO_MOBILE_DESIGN.md` 3.2)
Same status text and button. Full-width "Play Live Radio" primary pill. The volume row is **hidden on iOS** (`volumeSupported` false) and shown on Android and desktop.

### 5.3 Mini player (new, replaces the Caster bar)
Shown **after the first play** (`everStarted`), on every radio page.
- Mobile (below `lg`): fixed above the bottom tab bar, `bottom: calc(64px + env(safe-area-inset-bottom))`, height about 56px. Desktop: fixed at the bottom of the screen.
- White background, 1px top border `light-outline-variant`, soft upward shadow. Content: 40px emblem, station name **"Anchor Radio 106.9FM"** with the status line or now-playing title underneath (truncated), a round play/pause button (44px tap area), and a small **X** (`stop()`) that stops playback and hides the bar. On desktop add the volume slider (hidden when unsupported).
- Slide-in animation 250ms `cubic-bezier(0.2, 0, 0, 1)` (use `transform`), no animation when `prefers-reduced-motion` is set.
- Add bottom padding to the page and footer so the mini player never covers content.
- Hide the mini player while the hero console is fully visible on the Home page (optional, uses `IntersectionObserver`) to avoid two players on screen.

### 5.4 Other Listen Live buttons
Hero "Play Live Radio", mobile **Live** tab (navigates to `/` and calls `play()` if idle), Tune In page card, "Tune In Tonight", flagship "Listen Live", Our Story buttons: all use `PlayLiveButton` or call `usePlayer().play()` directly.

---

## 6. Rules and edge cases

- **Never autoplay.** Playback starts only from a tap or click. Starting inside the click handler satisfies browser autoplay rules, including iOS Safari.
- **One audio element** for the whole site, in the root layout. Never create a second one in a page or component.
- **Church pages** (`/church/...`) use the same provider if they show a Listen button. They link to `/` otherwise.
- **Pause stops the download.** Resuming joins the live broadcast again (a short "Connecting…" is normal).
- **Background and lock screen:** audio should continue when the screen locks (Media Session helps). If a platform stops it, the status moves to `paused` or `offline` correctly (do not leave the UI showing "playing").
- **Content-Security-Policy**, if one is added later: allow `media-src https://stream.radiojar.com`. No `connect-src` entry for RadioJar is needed because only the server calls its API.
- **Analytics events** (the existing analytics wrapper): `radio_play`, `radio_pause`, `radio_error` (include retry count), `radio_listen_30s` (fire once per session after 30 seconds of continuous playback).
- **Costs and limits:** RadioJar serves the audio, so the Vercel plan is not used for listener bandwidth. Check the RadioJar plan's listener limit and add the owner as a contact for stream-quota emails.

## 7. Files

```
src/components/player/
  PlayerProvider.tsx      # section 3
  PlayLiveButton.tsx      # section 3.1
  PlayPauseButton.tsx     # round icon button (sizes: 44, 48, 120)
  VolumeControl.tsx       # slider + icon, hides when unsupported
  PlayerStatusText.tsx    # status line with aria-live
  MiniPlayer.tsx          # section 5.3
src/app/api/radio/now-playing/route.ts   # section 4
```

Delete after migrating: `CasterDock.tsx`, `ListenLiveButton.tsx` (old), and any Caster env variables and docs references.

## 8. Testing checklist

- [ ] The HTTPS stream plays on Chrome and Firefox (desktop), Safari (macOS and iOS), and Chrome on Android
- [ ] Press Play, navigate across pages: audio keeps playing, no restart, no second audio element
- [ ] Pause stops network traffic (check the browser's network tab), and Play rejoins live audio
- [ ] Unplug the network while playing: status shows "Connecting…" then "We are off air right now…"; reconnect restores playback
- [ ] Volume slider works on desktop and Android; it is hidden on iPhone
- [ ] The now-playing title updates about every 20 seconds while playing and falls back to the static text if the API fails
- [ ] Lock screen and notification show the station name and play/pause controls on a phone
- [ ] The mini player appears after the first play, sits above the tab bar on mobile, never covers the footer, and X stops playback
- [ ] No console errors, no mixed-content warnings, and keyboard use works (Space or Enter on the buttons, arrow keys on the slider)
- [ ] `grep -r "caster" src` returns nothing
- [ ] Only design tokens are used (the `AGENTS.md` Rule 2 searches are clean), and no green
- [ ] `lint`, `typecheck` and `build` pass, Lighthouse mobile Performance is 90+, and the first page load does not download audio

## 9. Open questions for the owner

1. Please confirm the exact **HTTPS stream address** with RadioJar support (so it will not change) and whether the station has a listener limit on its plan.
2. Should the mobile **Live** tab start playing immediately, or only go to the Home page?
3. Does RadioJar's now-playing data show the real song and show titles (Codex will check the live response)? If it shows programs, may the site display the current program name too?
4. Should the mini player have a stop (X) button, or only play and pause?
5. Does the owner want listener analytics (how many people press play) on the site?
