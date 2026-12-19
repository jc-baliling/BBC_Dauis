# Anchor Radio 106.9FM – Mobile Landing Page Spec

This file describes the **mobile version of the radio Home page (`/`)**, taken from the uploaded reference `code_5e577d.html`. It adds to `ANCHOR_RADIO_SITE_DESIGN.md` (which describes the desktop radio site). **Colors, fonts and tokens stay exactly as in the project.**

**Related files**
- `ANCHOR_RADIO_SITE_DESIGN.md`: radio site structure, content (`src/content/radio.ts`), pages, Supabase. Read it first. **Where this file talks about mobile layout, this file wins.**
- `CASTER_PLAYER_IMPLEMENTATION.md`: the free Caster.fm player. **It wins on anything about the player.**
- `AGENTS.md`: **read `globals.css` for the color scheme before styling.** Tokens only, no hard-coded colors.
- Keep the reference at `docs/reference/code_5e577d.html`. Do not copy its inline script (fake play toggle), Tailwind CDN tags, or the Material Symbols font. The reference links to sibling `.html` files. In Next.js use the real routes in section 8.

Stack: Next.js (App Router) + TypeScript, Tailwind CSS, shadcn/ui, GSAP, Supabase, Vercel.

---

## 1. Colors and fonts (no change)

The mobile reference uses the **same tokens as the project**: `brand-navy #0C3D7A`, `brand-footer #072B53`, `brand-banner #1843AD`, `light-primary #1353D8`, `light-primary-container #EBF1FF`, `light-on-primary-container #00297A`, `light-secondary-container #D7E3FF`, `light-surface #FFFFFF`, `light-surface-container-low #F6F9FE`, `light-surface-container #EEF4FB`, `light-outline #8A94A6`, `light-outline-variant #DCE4F0`, `light-on-surface #1B2433`, `light-on-surface-variant #5A6577`. Verify them in `globals.css` (see `AGENTS.md`). **Do not add or change any color.** No green.

- Fonts: Inter (headings, labels, buttons) and Work Sans (paragraphs), already set up globally.
- **Mobile type sizes:** H1 `display-md-mobile` 30/36 bold, letter-spacing -0.5px · H2 `headline-lg-mobile` 26/32 semibold · card title `title-lg` 20/28 · item title `title-md` 16/24 · body `body-md` 15/24 · button and nav label `label-lg` 14/20 · small label `label-sm` 12/16 uppercase, letter-spacing 1.2px.
- **Spacing:** side padding `page-margin` 20px, section padding `py-10` (40px), gaps `gutter-sm` 8px, `gutter-md` 16px, `gutter-lg` 24px.
- **Radius:** cards `rounded-xl` (24px), buttons and pills `rounded-full`.

## 2. Breakpoints

- **Below `lg` (under 1024px): this mobile UI**: sticky header with hamburger, bottom tab bar, single-column sections. Between 640px and 1023px, keep the same layout but center the content in `max-w-2xl`.
- **`lg` and up:** the desktop radio layout from `ANCHOR_RADIO_SITE_DESIGN.md` (floating pill header, 12-column hero).
- Use `lg:hidden` for `MobileHeader` and `BottomTabBar`, and `hidden lg:block` for the desktop pill header. Build mobile first. In the root layout export `viewport: { width: "device-width", initialScale: 1, viewportFit: "cover" }` so safe areas work on notched phones.

---

## 3. Mobile Home page – sections (top to bottom)

### 3.1 Sticky header (`MobileHeader`)
- `sticky top-0 z-30`, white background (`bg-light-surface`), 1px bottom border `light-outline-variant`.
- Row (side padding 20px, vertical padding 12px, space-between):
  - Left link to `/`: Anchor Radio emblem **36×36** (`object-contain`, 1px border `light-outline-variant`, rounded) + two lines: **"Anchor Radio"** (label-lg) and **"106.9 FM · Live"** (label-sm, blue `light-primary`).
  - Right: round **hamburger button**, visual size 40px with a **44×44px tap area**, `Menu` icon (switches to `X` when open).
- **Dropdown nav drawer** under the header (white, bottom border, vertical list, each link a full-width row with at least 48px height, label-lg): **Listen Live** (`/`), **Lineup** (`/lineup`), **Tune In** (`/tune-in`), **Requests** (`/requests`), **Our Story** (`/about`), **Sister Stations** (`/stations`, see section 8).
- Accessibility: button has `aria-expanded`, `aria-controls` and an accessible name; Escape and a route change close the drawer; focus returns to the button. Only the drawer links are focusable when it is open.

### 3.2 Hero (`HeroMobile`)
- Section `relative bg-brand-navy text-white py-10 overflow-hidden`.
- Background photo `images/hero-studio.jpg` (`object-cover`, `next/image` with `priority`, `sizes="100vw"`) with a navy overlay (`bg-brand-navy` at about 80% opacity) so the text stays readable.
- Content column (20px side padding, 16px gaps, left aligned):
  1. **Live pill** (`rounded-full bg-brand-footer`, 1px `light-outline` border, white dot that pulses with CSS, label-sm): **"Live · 106.9 FM · Bohol"**
  2. **H1** (`display-md-mobile`, `text-balance`): **"Anchored in Truth. Streaming Live."**
  3. Paragraph (body-md, light text `light-secondary-container`): "The best Christian music in Bohol — Christ-centered songs and Scripture preaching 24/7."
  4. **Studio Deck Console card** (`bg-brand-footer`, 1px `light-outline` border, `rounded-xl`, overflow hidden):
     - Top image, 128px high (`images/console.jpg`, `object-cover`) with a footer-navy overlay; bottom-left **"106.9 FM"** (`display-md-mobile`, white); bottom-right pill **"Stereo"** (`bg-brand-footer`, border, label-sm).
     - White lower panel (16px padding, 16px gaps): row with the station badge (44×44, `object-contain`, bordered) + **"Anchor Radio Live"** (title-md) and **"Ready to stream 24/7"** (body-md); then a **full-width primary pill button** with a `Play` icon and **"Play Live Radio"** (title-md, minimum height 48px).
     - The reference's volume row (slider and percent) is **removed on the free Caster plan**, see 3.7.

### 3.3 Telemetry strip
`bg-brand-footer`, white text, `py-5`, 1px top border `light-outline`. 2-column grid (20px side padding, 16px gap). Two centered cells, each with a value (title-lg) and a caption (body-md):
**106.9 FM** · "Bohol Signal" | **24 / 7** · "Online Stream".

### 3.4 Featured on Air
Section `bg-light-surface py-10`, column with 24px gaps and 20px side padding.
- Label **"Weekly Broadcast Lineup"** (label-sm, blue) and H2 **"Featured on Air"**.
- **Flagship card** (`rounded-xl bg-brand-navy text-white`, padding 24px, 8px gaps): pill **"Flagship · Mon–Fri · 2:00 PM"** (`bg-brand-footer`, border, label-sm), title **"The Baptist Voice"** (title-lg), presenter **"With Bro. John Paul"** (label-lg), description "Afternoon Scripture preaching and gospel truth broadcast live across Bohol."
- Full-width pill link `bg-light-primary-container text-light-on-primary-container`, padding 12px 24px, label **"View Full Lineup (6 Shows)"** with an `ArrowRight` icon, linking to `/lineup`. The number comes from `programs.length`, not a typed value.
- Data comes from the flagship entry in `src/content/radio.ts`.

### 3.5 Station Directory (2×2 hub)
Section `bg-light-surface-container py-10`, 20px side padding, 24px gaps. Label **"Explore More"**, H2 **"Station Directory"**, then a **2-column grid** (8px gap) of four tappable cards. Each card: white, 1px `light-outline-variant` border, `rounded-xl`, padding 16px, vertical stack with a blue icon, title (title-md) and caption (body-md), minimum 112px high.

| Icon (lucide) | Title | Caption | Route |
|---|---|---|---|
| `Podcast` | Tune In | FM, web & social | `/tune-in` |
| `Heart` | Requests | Songs & prayer | `/requests` |
| `BookOpen` | Our Story | Mission in Bohol | `/about` |
| `RadioTower` | Sister Stations | Regional network | `/stations` |

If `/stations` is not enabled (section 8), render a 3-card layout without it, with the last card spanning two columns.

### 3.6 Footer
`bg-brand-footer`, white text, `py-10`, 20px side padding. Row: emblem (36×36, white tile) + **"Anchor Radio 106.9FM"** (title-md) and **"Tagbilaran City, Bohol"** (body-md). Below, a paragraph with a top border `light-outline`: **"© {current year} Anchor Radio 106.9FM. Broadcasting from Tagbilaran City, Bohol."** (compute the year in code). Add the optional church credit line from `ANCHOR_RADIO_SITE_DESIGN.md` section 8. **Add bottom padding equal to the bottom tab bar height plus the safe area** so the footer is never hidden.

### 3.7 Fixed bottom tab bar (`BottomTabBar`)
- `fixed bottom-0 inset-x-0 z-40`, white, 1px top border `light-outline-variant`, 4-column grid, height 64px plus `env(safe-area-inset-bottom)` padding.
- Four items, each a vertical stack (icon over label-sm, 44px minimum tap area): **Live** (`Radio`, `/`), **Lineup** (`CalendarDays`, `/lineup`), **Tune In** (`Podcast`, `/tune-in`), **Requests** (`Heart`, `/requests`).
- The current route is highlighted: icon and label in `light-primary`, others in `light-on-surface-variant`. Use `aria-current="page"`.
- The **Live** tab goes to `/` and also opens the Caster player bar (`setOpen(true)`), because it is the listening tab.
- Add `pb-[calc(64px+env(safe-area-inset-bottom))]` to the page wrapper so content is not hidden behind it.

---

## 4. Player behavior on mobile (free Caster.fm plan)

The reference has a custom play/pause toggle, volume slider and "Now Playing" text. **Do not build those.** The free Caster plan only allows its embedded widget.

1. **Play Live Radio** (hero console button), the **Live** tab, and any "Listen Live" link call `useCasterDock().setOpen(true)`.
2. The Caster bar **slides up above the bottom tab bar**, not behind it. Update `CasterDock` so that below `lg` the dock sits at `bottom: calc(64px + env(safe-area-inset-bottom))`, and at `lg` and up at `bottom: 0`. It has a higher `z-index` than page content but below the drawer.
3. The visitor presses **play** inside the bar (two taps in total, because browsers block autoplay). Audio continues across pages. **Minimize** hides the bar and does not stop audio.
4. The console status text stays static ("Anchor Radio Live", "Ready to stream 24/7"). No fake "Now Playing" text, no volume row. Optionally show a small line under the button: "Press Play, then use the player bar for volume."
5. Keep the widget color `data-color` as the site blue.
6. **Future (Caster Cloud Plus):** with a direct stream URL, build `RadioConsoleMobile` with the same `mode` prop as the desktop console (`"caster-dock"` now, `"native"` later) to restore the toggle, the volume slider and the live now-playing text. Keep the card markup the same.

---

## 5. Other mobile pages

All radio pages from `ANCHOR_RADIO_SITE_DESIGN.md` use the same mobile header, bottom tab bar and footer. Each has a compact hero (`bg-brand-navy`, `py-10`, label, H1 in `display-md-mobile`, one sentence) and then single-column content.

| Route | Mobile layout notes |
|---|---|
| `/lineup` | The tab filter (All Shows · Weekdays · Saturdays) is a full-width pill row that fits 3 tabs on a 360px screen. One card per row, flagship card first, Evening Echoes last. |
| `/tune-in` | Three stacked cards, a "Play Live Radio" card with the same behavior as the hero button, and the FAQ accordion. |
| `/requests` | The form with large inputs (minimum 48px high, 16px font to stop iOS zoom), full-width "Send to Studio" button, then the studio hotline card with full-width call button. |
| `/about` | Story text, the "106.9 FM Stereo · Bohol" navy card, team photo. |
| `/stations` | See section 8. |

## 6. Components and files

```
src/components/radio/mobile/
  MobileHeader.tsx          # sticky header + hamburger (client)
  MobileNavDrawer.tsx       # dropdown drawer (client)
  HeroMobile.tsx
  ConsoleCardMobile.tsx     # uses ListenLiveButton
  TelemetryStripMobile.tsx
  FeaturedOnAir.tsx
  StationDirectory.tsx
  BottomTabBar.tsx          # client, uses usePathname
src/components/radio/ RadioFooter.tsx (shared, responsive)
src/components/player/ CasterDock.tsx (update the mobile bottom offset) · ListenLiveButton.tsx
src/content/radio.ts        # shared with desktop
```

Wire both header variants into `src/app/(radio)/layout.tsx` (`MobileHeader` and `BottomTabBar` with `lg:hidden`, the desktop header with `hidden lg:block`). Reuse content and sub-components from the desktop build. Do not duplicate data.

## 7. Behavior, animation and performance

- **GSAP (as in Phase 6), light on mobile:** hero stagger (live pill, H1, paragraph, console card; fade-up 0.5s `power3.out`), section fade-ups on scroll (`ScrollTrigger`, `once: true`). Animate only `transform` and `opacity`. Wrap in `gsap.matchMedia()` and disable for `prefers-reduced-motion`.
- Tap feedback with CSS only (`active:scale-[0.98]`, 150ms ease-out, as the reference's state-change token).
- Hero image: `priority`, correct `sizes`, compressed (target under 150 KB). Lazy load everything else. Avoid layout shift (reserve image heights).
- **Test devices and widths:** 360px, 390px, 430px, and landscape. Test iOS Safari (notch and home bar) and Android Chrome (address bar resizing). Use `min-h-dvh` instead of `100vh`.
- Many listeners are on mobile data: keep the first load light, never autoplay, and do not load the Caster widget script until the first Listen Live tap if that does not break the layout (confirm in testing; otherwise load it after the page is idle).

## 8. Sister Stations (new in the reference)

The reference adds a **"Sister Stations: Regional network"** card and page. The owner has not supplied any content for it. Until the owner does:
- Build `/stations` only if content exists in `src/content/stations.ts`. Put a `featureFlags.stations` flag in `src/content/flags.ts` (default `false`).
- With the flag off: hide the card (section 3.5) and the drawer link, and the route returns 404.
- When enabled, the page lists each station as a card (name, frequency, city, phone, Facebook link). Never invent stations.

## 9. Acceptance checklist

- [ ] On a 390px screen `/` matches the reference layout: sticky header, hero with console card, telemetry strip, featured program, 2×2 directory, footer, bottom tab bar
- [ ] Hamburger drawer opens and closes with keyboard and touch, closes on navigation, and has correct ARIA
- [ ] Play Live Radio and the Live tab open the Caster bar above the tab bar, with no overlap and safe areas respected on notched phones
- [ ] Audio keeps playing across pages, and Minimize does not stop it
- [ ] No fake "Now Playing" text, no volume row, and only one widget on the site
- [ ] The footer and last section are never covered by the tab bar or the player bar
- [ ] All tap targets are at least 44×44px and body text is at least 15px; form inputs use 16px to avoid iOS zoom
- [ ] The desktop layout appears at 1024px and up, and the mobile layout below it, with no horizontal scrolling at 360px
- [ ] Only design tokens are used (the `AGENTS.md` Rule 2 searches come back clean), and no green
- [ ] `lint`, `typecheck` and `build` pass, and Lighthouse mobile Performance is 90+, Accessibility 95+

## 10. Open questions for the owner

1. **Sister Stations:** is there a regional network to list? Send the station names, frequencies, cities and contacts, or keep the card hidden.
2. Should the **Live** tab always open the player bar, or only go to the Home page?
3. Provide the hero studio photo, the console photo and the Anchor Radio emblem (see `ANCHOR_RADIO_SITE_DESIGN.md` section 7).
4. Will the station upgrade to Caster.fm Cloud Plus later for the custom console (volume slider and live now-playing text)?
