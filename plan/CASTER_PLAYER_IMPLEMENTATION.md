# Caster.fm Radio Player – Implementation Brief

**Read this together with** `CODEX_IMPLEMENTATION.md` and `LANDING_PAGE_REDESIGN.md`.
**Where they conflict, this file wins for everything about the radio player.**

The station uses the **free Caster.fm Cloud plan**. On this plan Caster does not give a direct stream link, so the site cannot build its own audio player. It must use Caster's embedded player widget. Do not try to guess or scrape a stream URL.

---

## 1. What changes in the earlier files

| Earlier plan | Now |
|---|---|
| Phase 3 in `CODEX_IMPLEMENTATION.md`: `PlayerProvider`, custom `PlayButton`, `MiniPlayer`, retry logic, Media Session | **Remove.** Replace with the `CasterDock` component below |
| `app/api/radio/now-playing/route.ts` | **Remove.** Caster's widget shows the now-playing title itself |
| `RADIO_STATUS_URL`, `NEXT_PUBLIC_RADIO_STREAM_URL` env vars | **Remove.** Use the two Caster variables in section 2 |
| `PlayerCard` on Home, `RadioDock` in `LANDING_PAGE_REDESIGN.md` section 5.2 (custom play button, volume slider, offline state) | **Replace** with a "Listen Live" button card that opens the dock (section 5) |
| Listen page big custom play button and offline message | **Replace** with a "Listen Live" button that opens the dock |
| Mobile bar "Listen" item | Keep, but it opens the dock |

Everything else (pages, cards, forms, Supabase, GSAP, SEO, landing page layout) stays as written.

**Future option:** if the station upgrades to Caster.fm **Cloud Plus** and gets a direct stream link, the custom player plan from the earlier files can be used again. Keep the Listen Live button component API unchanged so the switch is easy.

---

## 2. Environment variables

Add to `.env.local`, `.env.example` and the Vercel project settings (Production and Preview):

```
NEXT_PUBLIC_CASTER_PUBLIC_TOKEN=c74cd5e8-bd4d-4050-b5ac-a6d8577db9b7
NEXT_PUBLIC_CASTER_CHANNEL_ID=a37cb505-c731-45be-ad46-4e0d4feb59dd
```

The public token and channel ID are meant to be visible in a website's code, so `NEXT_PUBLIC_` is correct. Restart `npm run dev` after changing env files, and redeploy on Vercel after adding the variables.

The channel ID makes it a **single-station player**. An empty channel ID would show a multi-channel player.

---

## 3. The Caster embed (reference)

This is the original embed code from the Caster.fm console. The component below recreates it in a React-safe way.

```html
<div data-type="newStreamPlayer"
     data-publicToken="c74cd5e8-bd4d-4050-b5ac-a6d8577db9b7"
     data-theme="light"
     data-color="e81e4d"
     data-channelId="a37cb505-c731-45be-ad46-4e0d4feb59dd"
     data-rendered="false"
     class="cstrEmbed">
  <a href="https://www.caster.fm">Shoutcast Hosting</a>
  <a href="https://www.caster.fm">Stream Hosting</a>
  <a href="https://www.caster.fm">Radio Server Hosting</a>
</div>
<script src="//cdn.cloud.caster.fm//widgets/embed.js"></script>
```

Rules:
- **Keep the three Caster.fm backlinks.** Caster requires them (they are hidden by the widget) and the player will not load without them.
- Use `https://cdn.cloud.caster.fm/widgets/embed.js` (with `https:` and a single slash).
- Use **one** widget on the whole site. Two widgets on a page will conflict.
- Change `data-color` from `e81e4d` (red) to the site blue, `2563EB` (or `1353D8` if the landing page color tokens are adopted site-wide).

---

## 4. Components

### 4.1 `src/components/player/CasterDock.tsx`

A client component mounted **once** in the root layout. It holds the widget so audio keeps playing across page changes. Do not render the embed as plain JSX in a server component: the widget rewrites the DOM after loading.

```tsx
"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";

type DockContextValue = { open: boolean; setOpen: (v: boolean) => void };

const DockContext = createContext<DockContextValue>({ open: false, setOpen: () => {} });

export const useCasterDock = () => useContext(DockContext);

export function CasterDockProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    el.innerHTML = `
      <div data-type="newStreamPlayer"
           data-publicToken="${process.env.NEXT_PUBLIC_CASTER_PUBLIC_TOKEN}"
           data-theme="light"
           data-color="2563EB"
           data-channelId="${process.env.NEXT_PUBLIC_CASTER_CHANNEL_ID ?? ""}"
           data-rendered="false"
           class="cstrEmbed">
        <a href="https://www.caster.fm">Shoutcast Hosting</a>
        <a href="https://www.caster.fm">Stream Hosting</a>
        <a href="https://www.caster.fm">Radio Server Hosting</a>
      </div>`;

    const script = document.createElement("script");
    script.src = "https://cdn.cloud.caster.fm/widgets/embed.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      script.remove();
      el.innerHTML = "";
    };
  }, []);

  return (
    <DockContext.Provider value={{ open, setOpen }}>
      {children}
      <div
        role="region"
        aria-label="Anchor Radio 106.9FM player"
        aria-hidden={!open}
        className={`fixed inset-x-0 bottom-0 z-50 border-t border-light-outline-variant bg-white shadow-lg transition-transform duration-200 ${
          open ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="relative mx-auto max-w-6xl p-3">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-3 top-3 z-10 text-sm font-medium text-light-on-surface-variant"
          >
            Minimize
          </button>
          <div ref={host} />
        </div>
      </div>
    </DockContext.Provider>
  );
}
```

Notes:
- The dock is **hidden with a transform, not unmounted or `display:none`**, so the widget keeps its size and the audio keeps playing when minimized.
- "Minimize" hides the bar only. It does **not** stop the audio. The listener pauses inside the widget.
- Use `inert` or `tabIndex={-1}` handling so hidden controls are not reachable by keyboard when `open` is false.
- When the dock is open, add bottom padding to the page (for example `pb-24`) so it does not cover the footer, and place the mobile bottom bar above it.

### 4.2 `src/components/player/ListenLiveButton.tsx`

```tsx
"use client";

import { useCasterDock } from "./CasterDock";

type Props = { className?: string; children?: React.ReactNode };

export function ListenLiveButton({ className, children }: Props) {
  const { setOpen } = useCasterDock();
  return (
    <button type="button" onClick={() => setOpen(true)} className={className}>
      {children ?? "Listen Live"}
    </button>
  );
}
```

### 4.3 Root layout

In `src/app/layout.tsx`, wrap the page content once:

```tsx
import { CasterDockProvider } from "@/components/player/CasterDock";

<body>
  <CasterDockProvider>{children}</CasterDockProvider>
</body>
```

---

## 5. Listen Live behavior (what happens on click)

1. The visitor taps any **Listen Live** button (hero, header, hero radio card, `/listen`, mobile bottom bar).
2. The Caster player bar **slides up** from the bottom.
3. The visitor presses **play** inside the bar. Browsers block audio that starts without a direct tap on the player, so a second tap is expected. Do not try to auto-click the widget.
4. The stream plays, and Caster's widget shows the station name and current show or song.
5. The audio **continues across pages** because the dock lives in the root layout.
6. **Minimize** hides the bar, and the audio keeps playing. Tapping Listen Live again brings the bar back. Pausing inside the widget stops the audio.
7. If the station is offline, Caster's widget decides what message to show. The site cannot customize it on the free plan.

Never autoplay audio on page load.

---

## 6. Where Listen Live buttons go

| Location | Style |
|---|---|
| Landing hero radio card | Card with emblem "106.9", label "On Air · 106.9 FM", "Anchor Radio Live", and a blue pill button "▶ Listen Live" |
| Header / pill menu | Text link "Listen" goes to `/listen` |
| Hero secondary button (optional) | Outline pill "Listen Live" |
| `/listen` page | Large "Listen Live" button in the gradient hero, plus the Programs, Three Ways to Tune and Our Story sections already specified |
| Mobile bottom bar | Listen · Call · Directions, where Listen opens the dock |

The landing page layout, colors and sections are shown in the design screen **"Landing Page (New Design)"** on the design canvas and are described in `LANDING_PAGE_REDESIGN.md`. Build the hero radio card as in that design.

---

## 7. Content security and hosting notes

- If a Content-Security-Policy header is added later, allow script and connect access to `cdn.cloud.caster.fm` and any Caster domains the widget loads from. Check the browser console for blocked requests.
- The site is served over HTTPS (Vercel). Do not add any `http://` resources.
- Ad blockers or strict privacy browsers may block the widget. The page must still work without it (the Listen Live button simply shows an empty bar). Add a fallback text line inside the dock: "Player not loading? Open Anchor Radio on Facebook." linking to `https://www.facebook.com/anchorradio1069fm`.

---

## 8. Acceptance checklist

- [ ] Widget loads in the dock on `localhost` and on the Vercel deployment
- [ ] Tapping Listen Live opens the bar, and pressing play starts the stream
- [ ] Audio keeps playing when navigating between pages
- [ ] Minimize hides the bar without stopping audio; pausing stops it
- [ ] Only one widget instance exists on any page (check the DOM)
- [ ] The three Caster.fm backlinks are present in the embed markup
- [ ] The Caster color matches the site blue
- [ ] Bar does not cover the footer or the mobile bottom bar
- [ ] No console errors, and `lint`, `typecheck` and `build` pass
- [ ] Env variables are set in Vercel (Production and Preview)

## 9. Open questions for the owner

1. Which Sunday time should the landing hero badge show: 10:00 AM (worship) or 9:00 AM (Sunday School)?
2. Will the station upgrade to Cloud Plus later for a direct stream link and a fully custom player?
3. Real photos, logo and the Anchor Radio emblem file are still needed.
