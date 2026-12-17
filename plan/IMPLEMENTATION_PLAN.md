# Bible Baptist Church (Dauis, Bohol) – Website Implementation Plan

**Stack:** Next.js (App Router) + TypeScript · Tailwind CSS · shadcn/ui · GSAP · Supabase · Vercel
**Radio:** Anchor Radio 106.9FM streamed through RocketBroadcaster
**Design reference:** the 7-screen UI canvas (Home, Listen Live, Visit, Location, Statement of Faith, Contact, Bible Way to Heaven)

---

## 0. Goals and conversion targets

| Priority | Conversion goal | Where it lives |
|---|---|---|
| 1 | Listen live to the radio | Home hero, player card, sticky mini-player, `/listen` |
| 2 | Plan a visit | "Plan Your Visit" button in header and hero, `/visit` |
| 3 | Download *Your New Life In Christ* PDF (lead capture) | Home download section, `/gospel` |
| 4 | Call, message or ask for prayer | Contact page, mobile bottom bar |

Track each goal as an analytics event (see Phase 8).

## 1. Design tokens (from the approved UI)

| Token | Value | Use |
|---|---|---|
| `brand-900` | `#1E40AF` | header, hero, footer, dark sections |
| `brand-600` | `#2563EB` | buttons, play button, labels, volume bar |
| `brand-100` | `#E8F0FE` | placeholder and soft backgrounds |
| `border` | `#E2E8F0` | card borders |
| `background` | `#FFFFFF` | page background |
| `foreground` | `#1B2433` | body text |

- **Headings, buttons, nav:** Inter (via `next/font/google`)
- **Paragraphs:** Work Sans (via `next/font/google`)
- Hero gradient: `linear-gradient(100deg, rgba(30,64,175,.95), rgba(37,99,235,.72))`
- No green and no photos in the hero sections (as decided in the design review).
- Buttons on blue sections are white with blue text. Buttons on white are `brand-600` with white text.

---

## Phase 1 – Project setup

**Goal:** a running, deployable empty shell.

- [ ] `npx create-next-app@latest` with TypeScript, Tailwind, ESLint, App Router, `src/` directory
- [ ] Initialize shadcn/ui: `npx shadcn@latest init`
- [ ] Install: `gsap @gsap/react @supabase/supabase-js @supabase/ssr zod react-hook-form @hookform/resolvers`
- [ ] Add shadcn components: `button card input textarea label form dialog sheet accordion tabs sonner slider skeleton badge`
- [ ] Configure `tailwind.config.ts` colors and font families from the tokens above
- [ ] Load Inter and Work Sans in `app/layout.tsx` using CSS variables `--font-inter` and `--font-worksans`
- [ ] Add `.env.local` and `.env.example` (see Environment variables)
- [ ] Connect the GitHub repo to Vercel and confirm the first deploy works
- [ ] Add Prettier, ESLint rules and a basic CI check (`lint`, `typecheck`, `build`)

**Suggested structure**

```
src/
  app/
    (site)/
      page.tsx                 # Home
      listen/page.tsx
      visit/page.tsx
      location/page.tsx
      beliefs/page.tsx
      contact/page.tsx
      gospel/page.tsx          # Bible Way to Heaven
      layout.tsx               # Header, Footer, MiniPlayer
    api/
      radio/now-playing/route.ts
      contact/route.ts
      download/route.ts
    admin/                     # Phase 7
  components/
    layout/  (Header, Footer, MobileBar)
    player/  (PlayerProvider, PlayerCard, MiniPlayer, PlayButton)
    sections/ (Hero, ServiceTimes, NewHere, DownloadCta, Events, LocationBlock)
    ui/      (shadcn)
  lib/
    supabase/ (client.ts, server.ts)
    gsap.ts
    schemas.ts
    analytics.ts
  content/                     # static copy until admin exists
  types/
```

**Done when:** the site builds on Vercel and shows a blank page with correct fonts and colors.

---

## Phase 2 – Layout and shared components

**Goal:** header, footer and mobile bar match the design.

- [ ] `Header`: logo text "Bible Baptist Church", nav (Visit, Listen, Beliefs, Contact), white "Plan Your Visit" button. Mobile uses a shadcn `Sheet` hamburger menu.
- [ ] `Footer`: address, three phone numbers, Facebook links, quick links, copyright
- [ ] `MobileBar` (mobile only, fixed bottom): Listen · Call · Directions
- [ ] `Button` variants: `primary` (blue), `onDark` (white), `outlineOnDark`
- [ ] `SectionHeading`, `Container` (max-width 1120px), `Card` styles
- [ ] Skip-to-content link, visible focus rings, 44px minimum touch targets

**Content to hard-code first (from the current site)**

- Church: 038-427-5091 · Pastor James O. Famador: 0998-456-5291 · Anchor Radio 106.9FM: 0999-962-2239
- Address: Hontanosas Rd., Zone 1, Totolan, Dauis, Bohol PH 6339
- Facebook: facebook.com/able.baptist (church), facebook.com/tiagopikot (pastor)
- Service times: Sunday 9:00 AM School, 10:00 AM Worship, 2:30 PM Youth, 3:00 PM Married Dept., 6:00 PM Evening; Wed, Thu, Fri and Sat 6:00 PM

**Done when:** every page shows the same header and footer, responsive from 360px to 1440px.

---

## Phase 3 – Radio player (RocketBroadcaster)

**Goal:** a reliable live stream that keeps playing while visitors browse.

### 3.1 Get the stream details
- [ ] From the RocketBroadcaster dashboard, copy the **HTTPS** stream URL (a `http://` stream will be blocked on an HTTPS site as mixed content)
- [ ] Check the dashboard for a **now-playing / status** endpoint (JSON or Icecast/Shoutcast status) and note its URL
- [ ] Confirm the stream allows browser playback (MP3 or AAC) and whether CORS headers are needed

### 3.2 Build the player
- [ ] `PlayerProvider` (React context in the root layout so audio persists across route changes) holding a single `HTMLAudioElement`
- [ ] States: `idle → loading → playing → paused → error/offline`
- [ ] `PlayButton` (round, blue, white ring) used in the hero card, `/listen` and the mini-player
- [ ] `PlayerCard` (Home): LIVE label, "Anchor Radio 106.9FM", now-playing title, volume slider (shadcn `Slider`)
- [ ] `MiniPlayer` (fixed bottom bar, appears after first play, sits above `MobileBar` on mobile)
- [ ] Offline state: "We are off air right now. Next service is Sunday 10:00 AM."
- [ ] Reconnect logic: retry on `stalled` / `error` with backoff (max 3 tries), then show offline state
- [ ] Add a cache-busting query string on each play so a paused live stream does not resume from old buffered audio
- [ ] Keyboard and screen-reader support: `aria-label="Play live radio"`, `aria-pressed`, live region announcing "Playing" or "Offline"
- [ ] Media Session API (lock-screen title and play/pause controls on phones)

### 3.3 Now-playing data
- [ ] `app/api/radio/now-playing/route.ts` fetches RocketBroadcaster status server-side (avoids CORS and hides any keys), returns `{ title, isLive }`
- [ ] Poll every 20–30 seconds only while audio is playing or the player card is visible
- [ ] Cache with `revalidate: 15` and fall back to "Anchor Radio 106.9FM" if the request fails

### 3.4 Listen Live page
- [ ] Large centered player on the blue gradient hero, off-air message, "Join us in person" and "Call the radio team" cards

**Done when:** pressing play on any page starts the stream, navigation does not interrupt it, and the offline state appears when the stream is unreachable. Test on iOS Safari, Android Chrome and desktop.

---

## Phase 4 – Static pages

**Goal:** all 7 screens built to match the design.

Build in this order:

1. **Home** (`/`): Hero, PlayerCard, ServiceTimes, NewHere, DownloadCta, Events, LocationBlock
2. **Visit** (`/visit`): hero + Sunday and weekday cards
3. **Listen** (`/listen`): built in Phase 3
4. **Location** (`/location`): map embed (Google Maps iframe or Mapbox), address, "Open in Maps" and "Call" buttons
5. **Beliefs** (`/beliefs`): shadcn `Accordion` for each belief (fill from the church's Statement of Faith)
6. **Contact** (`/contact`): phone cards + form (wired in Phase 5)
7. **Gospel** (`/gospel`): "Bible Way to Heaven" steps, "I prayed this prayer" form, PDF download button

**Content still needed from the church**
- Statement of Faith text and verses
- The plan-of-salvation steps and verses
- "New here?" notes (dress, parking, what to expect)
- Event list with dates, and permission to use any event images
- Directions and landmarks, plus the exact map pin

**Done when:** every page passes a visual comparison with the canvas at 390px, 768px and 1280px.

---

## Phase 5 – Supabase and forms

**Goal:** collect messages, prayer requests, decisions and PDF-download leads.

### 5.1 Database schema

```sql
-- Contact messages and prayer requests
create table messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  email text,
  type text not null check (type in ('message','prayer','decision')),
  body text not null,
  status text not null default 'new' check (status in ('new','followed_up','closed')),
  created_at timestamptz not null default now()
);

-- Leads from the New Life in Christ download
create table download_leads (
  id uuid primary key default gen_random_uuid(),
  name text,
  phone text,
  resource text not null default 'your-new-life-in-christ',
  created_at timestamptz not null default now()
);

-- Editable content
create table events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  starts_at timestamptz,
  image_url text,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table service_times (
  id uuid primary key default gen_random_uuid(),
  day text not null,
  label text not null,
  time_text text not null,
  sort_order int not null default 0
);
```

### 5.2 Security (Row Level Security)
- [ ] Enable RLS on every table
- [ ] `events` and `service_times`: public `select` only where published
- [ ] `messages` and `download_leads`: **no public select**. Inserts happen only through Next.js route handlers using the server-side key
- [ ] Never expose the `service_role` key to the browser

### 5.3 Forms
- [ ] Shared Zod schemas in `lib/schemas.ts` (used on client and server)
- [ ] `react-hook-form` + shadcn `Form` for Contact, Prayer Request, "I prayed this prayer", and the PDF download
- [ ] Route handlers (`/api/contact`, `/api/download`) validate, rate-limit (e.g. Upstash or a simple IP-based limit), add a honeypot field, then insert into Supabase
- [ ] Success state with a `sonner` toast and a clear next step
- [ ] Email notification to the church on new messages (Supabase database webhook or Resend)
- [ ] PDF download: store `Your_New_Life_in_Christ.pdf` in Supabase Storage (public bucket) or `/public`; the lead form is **optional** ("Skip and download") to avoid losing people

**Done when:** a submitted form appears in the Supabase table, the church receives a notification, and bots are blocked by the honeypot and rate limit.

---

## Phase 6 – Animations (GSAP)

**Goal:** polished but light motion that never blocks the call to action.

- [ ] Register plugins once in `lib/gsap.ts`: `ScrollTrigger` (and `useGSAP` from `@gsap/react`)
- [ ] Use the `useGSAP` hook with a scoped container so animations clean up on route changes
- [ ] Hero: staggered fade-up for headline, text and buttons (0.6s, `power3.out`)
- [ ] Player card: subtle slide-up, and a pulsing "LIVE" dot while playing
- [ ] Sections: fade-up on scroll with `ScrollTrigger` (`start: "top 85%"`, `once: true`)
- [ ] Cards: stagger children by 0.08s
- [ ] Button and card hover: CSS transitions (not GSAP)
- [ ] Respect `prefers-reduced-motion` using `gsap.matchMedia()` and disable animations in that case
- [ ] Animate only `transform` and `opacity`, and avoid layout shift
- [ ] Dynamically import GSAP only where used to protect the bundle size

**Done when:** Lighthouse performance stays above 90 on mobile with animations enabled.

---

## Phase 7 – Admin (optional but recommended)

**Goal:** let church staff update content without a developer.

- [ ] Supabase Auth (email magic link) with a single `admin` role
- [ ] Middleware protecting `/admin`
- [ ] Admin screens: Messages inbox (mark followed up), Events (add, edit, hide), Service times, Download leads (export CSV)
- [ ] Image uploads to Supabase Storage with size limits
- [ ] Home and Visit pages read events and service times from Supabase using ISR (`revalidate: 300`) with a static fallback

---

## Phase 8 – SEO, analytics and performance

**SEO**
- [ ] Per-page `metadata` (title, description, Open Graph, Twitter)
- [ ] `sitemap.ts`, `robots.ts`
- [ ] JSON-LD `Church` schema with address, phone, service hours and map
- [ ] Add the church to Google Business Profile and link the new site
- [ ] Keep the old URL paths in mind and add redirects in `next.config.ts` (old Joomla paths such as `/index.php/service-times` → `/visit`, `/index.php/our-location` → `/location`, `/index.php/contact-us` → `/contact`, `/index.php/statement-of-faith` → `/beliefs`, `/index.php/gods-simple-plan-of-salvation` → `/gospel`)

**Analytics (conversion tracking)** – Vercel Analytics or Plausible/GA4
- [ ] Events: `radio_play`, `radio_listen_30s`, `plan_visit_click`, `directions_click`, `call_click`, `pdf_download`, `contact_submit`, `prayer_submit`

**Performance and accessibility**
- [ ] `next/image` for all images, `next/font` for fonts, no layout shift
- [ ] Color contrast at least 4.5:1 for text, full keyboard navigation, WCAG AA review
- [ ] Target Lighthouse: Performance 90+, Accessibility 95+, SEO 100
- [ ] Test on low-bandwidth mobile connections (common in the Philippines): keep the first load light and never auto-play audio

---

## Phase 9 – Launch

- [ ] Add the production domain (baptistbohol.org) in Vercel and update DNS
- [ ] Set production environment variables in Vercel
- [ ] Set Supabase auth redirect URLs to the production domain
- [ ] Full QA pass: all forms, the radio stream, 404 page, redirects, mobile bottom bar
- [ ] Keep the old site reachable until DNS has propagated
- [ ] Submit the sitemap to Google Search Console
- [ ] Hand over: short admin guide and how to change the stream URL

---

## Environment variables

```
NEXT_PUBLIC_SITE_URL=https://baptistbohol.org
NEXT_PUBLIC_RADIO_STREAM_URL=        # RocketBroadcaster HTTPS stream
RADIO_STATUS_URL=                    # server-only now-playing endpoint
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=           # server-only, never NEXT_PUBLIC
RESEND_API_KEY=                      # optional, notification emails
CONTACT_NOTIFY_EMAIL=
```

## Suggested timeline

| Phase | Effort |
|---|---|
| 1 Setup | 0.5 day |
| 2 Layout | 1 day |
| 3 Radio player | 2 days |
| 4 Pages | 3 days |
| 5 Supabase and forms | 2 days |
| 6 GSAP | 1 day |
| 7 Admin | 2–3 days |
| 8 SEO, analytics, performance | 1 day |
| 9 Launch | 0.5 day |

## Open questions for the church

1. RocketBroadcaster stream URL (HTTPS) and now-playing endpoint
2. Statement of Faith and salvation-plan text
3. Church photos and the logo file (the current logo is `BBClogo.png`)
4. Which email or phone should receive contact and prayer notifications
5. Should the PDF download require a name and phone number, or stay optional?
