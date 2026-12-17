# AGENTS / Codex Implementation Brief – Bible Baptist Church Website

Build this site phase by phase. Finish and verify each phase (`pnpm lint && pnpm typecheck && pnpm build`) before starting the next. Ask before adding any dependency not listed here.

## Stack (fixed)
Next.js App Router + TypeScript · Tailwind CSS · shadcn/ui · GSAP (`gsap`, `@gsap/react`) · Supabase · Deploy on Vercel.

## Design rules (fixed)
- **Colors:** white background `#FFFFFF`, deep blue `#1E40AF` (header, heroes, footer, dark sections), bright blue `#2563EB` (buttons, play button, labels, volume bar), soft blue `#F1F5FF` (alternate sections), border `#E2E8F0`, text `#1B2433`. **No green. No photos in hero sections.**
- **Fonts:** Inter for headings, buttons and nav. Work Sans for paragraphs. Load with `next/font/google` as CSS variables `--font-inter` and `--font-worksans`.
- **Hero gradient** (Home, Listen, Visit): `linear-gradient(100deg, rgba(30,64,175,.95), rgba(37,99,235,.72))`, white text.
- **Buttons:** on white sections = blue `#2563EB`, white text. On blue sections = white background, blue text. Outline variant = transparent, white 2px border.
- **Use cards, not tables or row lists,** for programs, services and similar content. Card: white, `rounded-2xl`, 1px `#E2E8F0` border, 24px padding.
- Container max width 1120px. Mobile first. Touch targets at least 44px.

## Church data
- Bible Baptist Church, Pastor James O. Famador
- Address: Hontanosas Rd., Zone 1, Totolan, Dauis, Bohol PH 6339
- Phones: church 038-427-5091 · pastor 0998-456-5291 · Anchor Radio 106.9FM 0999-962-2239
- Radio Facebook: https://www.facebook.com/anchorradio1069fm
- Sunday: 9:00 AM Sunday School, 10:00 AM Divine Worship, 2:30 PM Youth Fellowship, 3:00 PM Married Dept., 6:00 PM Evening Worship
- Weekdays 6:00 PM: Wednesday Midweek Worship, Thursday Youth Bible Study, Friday Prayer Meeting, Saturday Music Ministers
- Any text in `[square brackets]` is a placeholder. Keep it in `src/content/*.ts` so it can be replaced later. Do not invent real content.

## Routes
`/` Home · `/listen` · `/visit` · `/location` · `/beliefs` · `/contact` · `/gospel` (Bible Way to Heaven)

---

## Phase 1 – Setup
1. Create the Next.js app (TypeScript, Tailwind, App Router, `src/`). Init shadcn/ui.
2. Install: `gsap @gsap/react @supabase/supabase-js @supabase/ssr zod react-hook-form @hookform/resolvers`.
3. Add shadcn components: button, card, input, textarea, label, form, sheet, accordion, slider, sonner, skeleton.
4. Put the design tokens above into `tailwind.config.ts` and `globals.css`. Add `.env.example`.

**Accept:** app builds, fonts and colors render correctly.

## Phase 2 – Layout
1. `Header`: text logo "Bible Baptist Church", nav (Visit, Listen, Beliefs, Contact), white "Plan Your Visit" button. Mobile: `Sheet` menu.
2. `Footer`: three columns (church and address, phone numbers, links and copyright), blue background.
3. `MobileBar` (mobile only, fixed bottom): Listen · Call · Directions.
4. Add a skip link and visible focus rings.

**Accept:** same header and footer on every route, correct from 360px to 1440px.

## Phase 3 – Radio player
Env: `NEXT_PUBLIC_RADIO_STREAM_URL` (HTTPS RocketBroadcaster stream), `RADIO_STATUS_URL` (server only).

1. `PlayerProvider` in the root layout owns one `HTMLAudioElement` so audio keeps playing across route changes. States: `idle | loading | playing | paused | offline`.
2. `PlayButton`: round, `#2563EB`, 4px white ring, white play/pause icon, `aria-label`, `aria-pressed`.
3. `PlayerCard` (Home): "LIVE · Anchor Radio 106.9FM" label, now-playing title, volume `Slider`.
4. `MiniPlayer`: fixed bottom bar, shown after first play, sits above `MobileBar` on mobile.
5. Add a cache-busting query string on each play. Retry up to 3 times on `error` or `stalled`, then show the offline state: "We are off air right now. Next service is Sunday 10:00 AM."
6. `app/api/radio/now-playing/route.ts` fetches `RADIO_STATUS_URL` server-side and returns `{ title, isLive }` with `revalidate: 15`. Fall back to "Anchor Radio 106.9FM". Poll every 20–30s only while the player is visible or playing.
7. Add the Media Session API. Never autoplay.

**Accept:** play starts from any page, navigation does not interrupt it, the offline state shows when the stream fails.

## Phase 4 – Pages

### Home `/`
Hero (gradient, no photo): eyebrow "Dauis, Bohol", H1 "A place to hear God's Word and belong.", text "Join us Sundays at 10:00 AM in Totolan, Dauis, or listen live on Anchor Radio 106.9FM.", buttons "Plan Your Visit" (white) and "Listen Live" (outline). Then, in order:
1. `PlayerCard` overlapping the hero bottom by 40px, with shadow
2. Service Times: two cards, "Sundays" and "During the Week"
3. "New here? Here is what to expect." three cards (Come as you are, Find us easily, Say hello first)
4. Dark blue section: "Your New Life In Christ" card + "Download Free PDF" button
5. "Church Life and Events": five cards (Labour of Love, Talent Fest, Youth Congress, Bible Quiz, A.G.A.P.E.), each with a small blue accent bar, no photos
6. Location: map embed + address + "Get Directions" and "Call 038-427-5091"

### Listen `/listen`
1. Hero (gradient): eyebrow "Live now", H1 "Anchor Radio 106.9FM", large 120px `PlayButton`, now-playing title, offline message.
2. **Programs Through the Week** (white section): eyebrow "Programs", H2, intro "Preaching, teaching and music, every day of the week." Show **cards in a 4-column grid** (2 columns tablet, 1 mobile): one card each for Monday to Saturday with day label, `[Program name]`, `[Time]`. Sunday is a dark blue card (`#1E40AF`, white text). The 8th card is "Full weekly schedule" with an "Open on Facebook" button linking to `https://www.facebook.com/anchorradio1069fm` (opens in a new tab with `rel="noopener noreferrer"`). **Do not render a table or row list.**
3. **Three Ways to Tune** (background `#F1F5FF`): three cards. "1 · On the radio / FM 106.9 / Tune any FM radio to 106.9 in Bohol." "2 · Online / Press play above / Listen on your phone or computer, wherever you are." "3 · On Facebook / Anchor Radio 106.9FM / Follow our page for programs and updates." + "Open Facebook" button.
4. **Our Story**: two columns. Left: eyebrow "Our story", H2 "Our Story", two `[placeholder]` paragraphs. Right: dark blue card with "Anchor Radio" label, large "106.9FM", `[Year started] · [Coverage area]`, `0999-962-2239`.
5. Two cards: "Join us in person" (Plan Your Visit button) and "Call the radio team" (Message on Facebook button).

### Visit `/visit`
Gradient hero "Plan Your Visit" + "Get Directions" button, then the two service-time cards (same component as Home).

### Location `/location`
Map embed, address, `[landmark / directions]` placeholder, "Open in Maps" button.

### Beliefs `/beliefs`
Gradient hero "What We Believe", then an `Accordion` with `[Belief title]` placeholders and a "Visit Us This Sunday" button.

### Contact `/contact`
Left: card with the three phone numbers. Right: form card (name, message or prayer request, "Send Message"). Wired in Phase 5.

### Gospel `/gospel`
Gradient hero "The Bible Way to Heaven", three step cards with `[Step title]` placeholders, buttons "I prayed this prayer, talk to me" and "Download Your New Life In Christ".

**Accept:** each page matches the description above at 390px, 768px and 1280px.

## Phase 5 – Supabase and forms
Create tables with RLS enabled on all of them:
- `messages(id uuid pk, name, phone, email, type check in ('message','prayer','decision'), body, status default 'new', created_at)`
- `download_leads(id uuid pk, name, phone, resource default 'your-new-life-in-christ', created_at)`
- `events(id, title, description, starts_at, image_url, is_published default true)` and `service_times(id, day, label, time_text, sort_order)`

Rules: `messages` and `download_leads` have no public read. Inserts go only through route handlers (`/api/contact`, `/api/download`) using the server key. `events` and `service_times` allow public select where published. Never expose `SUPABASE_SERVICE_ROLE_KEY` to the client.

Forms use `react-hook-form` + shared Zod schemas, a hidden honeypot field, and IP rate limiting. Show a `sonner` toast on success. The PDF lead form must have a "Skip and download" option.

**Accept:** submissions appear in Supabase, spam is blocked, secrets stay server-side.

## Phase 6 – GSAP
Register `ScrollTrigger` once in `lib/gsap.ts`. Use `useGSAP` with a scoped container. Hero: staggered fade-up (0.6s, `power3.out`). Sections and cards: fade-up on scroll (`start: "top 85%"`, `once: true`, stagger 0.08). Pulsing LIVE dot while playing. Animate only `transform` and `opacity`. Wrap everything in `gsap.matchMedia()` and disable when `prefers-reduced-motion` is set. Hover effects use CSS.

**Accept:** no layout shift, Lighthouse mobile performance 90+.

## Phase 7 – SEO, analytics, launch
- Per-page metadata, `sitemap.ts`, `robots.ts`, JSON-LD `Church` schema (address, phones, service hours).
- Redirects in `next.config.ts` from old paths: `/index.php/service-times` → `/visit`, `/index.php/our-location` → `/location`, `/index.php/contact-us` → `/contact`, `/index.php/statement-of-faith` → `/beliefs`, `/index.php/gods-simple-plan-of-salvation` → `/gospel`.
- Analytics events: `radio_play`, `plan_visit_click`, `directions_click`, `call_click`, `pdf_download`, `contact_submit`, `prayer_submit`.
- Accessibility: text contrast at least 4.5:1, full keyboard use, reduced motion respected.
- Deploy to Vercel, set env vars, add the production domain.

## Environment variables
```
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_RADIO_STREAM_URL=
RADIO_STATUS_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
CONTACT_NOTIFY_EMAIL=
```

## Still needed from the church
RocketBroadcaster stream and status URLs · Statement of Faith and salvation steps · radio program names and times · the story of Anchor Radio (start year, coverage area) · logo file · notification email
