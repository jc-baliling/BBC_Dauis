# Anchor Radio 106.9FM – Radio-Focused Website (Version 2)

**Decision from the pastor:** the website now focuses plainly on **Anchor Radio 106.9FM**, not on the church. This file tells Codex how to build that new version from the uploaded reference `code_e45f77.html`, **without deleting the existing church website code**.

**Related files**
- `AGENTS.md`: **read `globals.css` for the color scheme before styling.** Tokens only, no hard-coded colors.
- `CASTER_PLAYER_IMPLEMENTATION.md`: the radio player (free Caster.fm plan). **It wins on anything about the player.**
- `LISTEN_PAGE_DESIGN.md`, `LANDING_PAGE_DESIGN.md`, `BELIEFS_PAGE_DESIGN.md`, `CODEX_IMPLEMENTATION.md`: the church-site specs. **They stay valid for the church pages that are kept (section 1). Where they describe the Home page or `/listen`, this file replaces them.**
- Keep the uploaded reference at `docs/reference/code_e45f77.html`. It is the visual source of truth for the radio Home page. Do not copy its inline script (it is a fake play toggle), its Tailwind CDN tags, or the Material Symbols font.

Stack: Next.js (App Router) + TypeScript, Tailwind CSS, shadcn/ui, GSAP, Supabase, Vercel.

---

## 1. Retain the existing code (do this first)

Nothing from the church site is deleted.

1. **Tag the current state:** `git tag church-site-v1` (and push the tag) so the church version can always be restored.
2. **Use route groups** to separate the two sites:

```
src/app/
  (radio)/                  # NEW default site: Anchor Radio
    layout.tsx              # RadioHeader, RadioFooter, CasterDockProvider mount stays in root layout
    page.tsx                # Home /
    lineup/page.tsx
    tune-in/page.tsx
    requests/page.tsx
    about/page.tsx
  (church)/church/          # EXISTING church pages, moved, not rewritten
    layout.tsx              # existing PillHeader + footer for the church
    page.tsx                # old Home, now /church
    visit/page.tsx
    location/page.tsx
    beliefs/page.tsx
    contact/page.tsx
    gospel/page.tsx
  api/                      # keep existing routes
src/components/
  radio/                    # NEW
  church/                   # existing landing, beliefs, visit components moved here
  player/                   # shared (CasterDock, ListenLiveButton)
  ui/                       # shadcn, shared
```

3. **Move, do not copy.** Update imports after the move. Existing church routes change from `/visit` to `/church/visit`, and so on.
4. Add redirects in `next.config.ts` so old links keep working: `/visit` → `/church/visit`, `/location` → `/church/location`, `/beliefs` → `/church/beliefs`, `/contact` → `/church/contact`, `/gospel` → `/church/gospel`, `/listen` → `/` (Listen Live is now the Home page), plus the old Joomla paths (`/index.php/service-times` → `/church/visit`, `/index.php/contact-us` → `/church/contact`, `/index.php/statement-of-faith` → `/church/beliefs`).
5. The church pages are **not in the main radio navigation**. See section 8 for how they are reached.
6. Components that are really radio content (program cards, Tune In cards, Our Story) move from `components/listen/` to `components/radio/` and are reused.

---

## 2. Design tokens

The reference uses the **same blue and white tokens** already in the project (`brand-navy #0C3D7A`, `brand-footer #072B53`, `brand-banner #1843AD`, `light-primary #1353D8`, and the `light-*` surface and outline tokens). Verify them in `globals.css` (see `AGENTS.md`); add anything missing. **Do not change existing values.**

- **Fonts:** Inter (headings, labels, buttons) and Work Sans (paragraphs), via `next/font/google` as `--font-inter` and `--font-worksans`.
- **Type scale (from the reference):** display-lg 64/68 bold, letter-spacing -1.5px (mobile 32/38) · display-md 48/54 bold (mobile 30/36) · headline-lg 36/42 semibold (mobile 26/32) · headline-md 24/30 · title-lg 20/28 · title-md 16/24 · body-lg 18/28 · body-md 15/24 · label-lg 14/20 semibold · label-sm 12/16 bold uppercase, letter-spacing 1.2px.
- **Radius:** sm 6, default 10, md 14, lg 18, xl 24, full 9999. **Spacing:** section 64px, container `max-w-6xl` with 32px side padding.
- **Motion tokens:** state change 150ms ease-out, surface enter 250ms `cubic-bezier(0.2, 0, 0, 1)`.
- The reference also lists dark-mode tokens (`dark-*`). Define them as CSS variables if they are already in the project, but **do not build a dark mode toggle** in this version.
- **No green.** Icons from `lucide-react`: `Phone`, `Play`, `Pause`, `Mic`, `CalendarDays`, `PlayCircle`, `Moon`, `Send`, `ArrowUpRight`, `Volume2`.

### Buttons
Primary pill `#1353D8` with white text · white pill with blue circle play icon (hero) · outline pill (1px `light-outline-variant`, white text on dark, normal text on light) · navy pill (`brand-navy`, white text) for "Tune In Tonight".

---

## 3. Radio content (single source: `src/content/radio.ts`)

```
station = { name: "Anchor Radio 106.9FM", frequency: "106.9 FM", city: "Tagbilaran City, Bohol",
            hotline: "0999-962-2239", facebook: "https://www.facebook.com/anchorradio1069fm",
            tagline: "The best Christian music in Bohol" }
```

| # | Time | Program | Presenter | Description | Category | Days | Notes |
|---|---|---|---|---|---|---|---|
| 1 | Mon–Fri · 2:00 PM | The Baptist Voice | With Bro. John Paul | Afternoon Scripture preaching, Christ-centered encouragement, and gospel truth broadcast live across Bohol. | Weekday Anchor Broadcast | weekday | **Flagship**, icon Mic |
| 2 | Mon–Fri · 7:00 – 8:30 PM | What the Bible Says | With Bro. Jyro | Evening verse-by-verse Bible study and practical answers from God's Word. | Evening Bible Study | weekday | |
| 3 | Saturday · 10:00 AM | Medical Matters | With Nurse Beth | Trusted family health guidance, wellness tips, and compassionate care insights. | Saturday Wellness | saturday | |
| 4 | Saturday · 12:00 NN | Old Timers | With Tita Mel | Beloved classic hymns, timeless gospel songs, and warm midday fellowship. | Classic Hymns | saturday | |
| 5 | Saturday · 5:00 PM | Education for Life | With Sir Jun | Biblical wisdom for students, parents, and lifelong learners in our community. | Community Learning | saturday | |
| 6 | Mon–Fri · 10:00 PM | Evening Echoes | With Bro. Sam & Bro. Gian | Late-night Christian music, listener reflections, and peaceful devotionals before rest. | Nightly Devotional | weekday | **Full-width strip**, icon Moon, button "Tune In Tonight" |

Keep the data typed and in one file so Supabase can feed it later. The stat "6 Shows" must be `programs.length`, not a typed number.

---

## 4. Radio Home page `/` (sections in order)

### 4.1 Hero – "Epic Broadcast Stage" (navy)
- Section `bg-brand-navy`, background photo `images/hero-studio.jpg` (`object-cover`) with a navy overlay (`bg-brand-navy` at about 75% opacity). Use `next/image` with `priority`, real `width`, `height` and `alt` "Anchor Radio 106.9FM broadcast studio in Tagbilaran City, Bohol".
- **Floating pill header** (white, fully rounded, 1px `light-outline-variant` border, soft shadow): left, the Anchor Radio emblem (40px high, `object-contain`, bordered) + **"Anchor Radio"** and **"106.9 FM · Bohol"**. Right, nav links **Listen Live** (`/`), **Lineup** (`/lineup`), **Tune In** (`/tune-in`), **Requests** (`/requests`), and a primary pill **phone button "0999-962-2239"** (`tel:09999622239`).
  - **Mobile:** below `lg`, collapse the links into a shadcn `Sheet` opened by a hamburger. Keep the phone button visible if there is room.
- **12-column grid** (`lg:grid-cols-12`), items centered:
  - **Left, 7 columns:**
    1. Live badge (primary pill, white pulsing dot, label-sm): **"Live Broadcast · 106.9 FM · Tagbilaran City"**
    2. H1 (display-lg): **"Anchored in Truth. Streaming Live."**
    3. Paragraph (body-lg, max-w-xl, light blue text): "The best Christian music in Bohol, broadcasting Christ-centered songs, Scripture preaching, and uplifting programs across the island and 24/7 online."
    4. Buttons: large white pill with a 36px blue circle and play icon and text **"Play Live Radio"**, and outline pill with a `CalendarDays` icon **"Explore Lineup"** (links to `/lineup`).
  - **Right, 5 columns: Studio Deck Console card** (`bg-brand-footer`, 1px `light-outline` border, 24px radius, overflow hidden):
    - Top, 192px high: studio console photo (`images/console.jpg`) with a navy overlay; bottom-left label **"Frequency"** over big **"106.9"** (display-md); bottom-right a primary pill **"FM Stereo"**.
    - Bottom panel (white): station badge image (48px high) + **"Anchor Radio Live"** and substatus line, and a round 48px primary button.
    - Volume row (icon, slider, percent) in the reference.
- **Player behavior (free Caster.fm plan):**
  - The hero "Play Live Radio" button and the console's round button **do not control audio themselves**. Both call `useCasterDock().setOpen(true)`, which opens the Caster bar. The visitor then presses play in the bar (two taps in total, because browsers block autoplay).
  - **Remove the volume row** from the console (volume is in Caster's widget) and replace it with a small line: "Press Play Live Radio to open the player."
  - Console status text stays static: **"Anchor Radio Live"** and **"Ready to stream 24/7"**. Do not fake "Now Playing" text.
  - The reference's fake toggle script must **not** be ported.
- **Future (if the station upgrades to Caster Cloud Plus and gets a direct stream URL):** build `RadioConsole` with a `mode` prop (`"caster-dock"` now, `"native"` later). In `native` mode the buttons toggle a real `HTMLAudioElement`, the volume slider works, and the status shows the real now-playing title. Keep the markup of the card identical so only the logic changes.

### 4.2 Station telemetry strip (`bg-brand-footer`, 1px top and bottom border)
Container `max-w-6xl`, grid 2 columns on mobile and 4 on `md`. Each cell: big value (headline-md, white) and small caption.
**106.9 FM** · Bohol Broadcast Signal | **24 / 7** · Global Online Stream | **6 Shows** · Weekly Live Programs | **0999-962-2239** · Direct Studio Hotline (`tel:` link).

### 4.3 Weekly Broadcast Lineup – bento schedule (white, `py-section`)
- Header row: label **"Weekly Broadcast Lineup"**, H2 **"Programs Through the Week"**, and a **pill tab filter** (container `light-surface-container`, 1px border): **All Shows · Weekdays · Saturdays**. Active tab is primary with white text. Build with shadcn `Tabs` (`role="tablist"`, arrow keys, client-side filtering by `days`).
- Grid: 1 column mobile, 2 on `md`, 3 on `lg`, 24px gap.
  - **Flagship card** (spans 2 columns on `lg`): `bg-brand-navy`, white text. Top: primary chip **"Flagship · Mon–Fri · 2:00 PM"** and a `Mic` icon; title (headline-md) **The Baptist Voice**; presenter (title-md); description (max-w-xl). Footer row with top border: **"Weekday Anchor Broadcast"** label and a **"Listen Live"** link with a `PlayCircle` icon that opens the Caster bar.
  - **Programs 2 to 5:** `light-surface-container-low`, 1px border, 24px radius, padding. Time chip (weekday chips use `light-primary-container`, Saturday chips use `light-secondary-container`), title (title-lg), presenter (label-lg, blue), description, and a bottom label with a top border for the category.
  - **Evening Echoes strip** (full width on `lg`): `light-surface-container`, a chip for the time and a "Nightly Devotional" label, title **"Evening Echoes — With Bro. Sam & Bro. Gian"**, description, and a navy pill button with a `Moon` icon **"Tune In Tonight"** that opens the Caster bar.
- When a filter hides the flagship or strip, the remaining cards reflow without gaps. Keep cards equal height within a row.

### 4.4 Three Ways to Tune In (`light-surface-container`, `py-section`)
Label **"Listen Anywhere"**, H2 **"Three Ways to Tune In"**, three white cards (1px border, 24px radius):
1. **01 · FM Dial**: **106.9 FM Across Bohol**: "Tune any car, home, or portable FM radio to 106.9 from Tagbilaran City to every town in Bohol."
2. **02 · Online 24/7**: **Live Web Audio**: "Press Play Live Radio in our hero console to stream crystal-clear audio worldwide." (include a **Play Live Radio** button that opens the Caster bar)
3. **03 · Social**: **Anchor Radio on Facebook**: "Follow our page for daily program reminders, live studio clips, and community updates." (link to the Facebook page, new tab, `rel="noopener noreferrer"`)

### 4.5 Listener Request / Prayer hub (white, `py-section`)
12-column grid, **7 + 5**.
- **Left card** (`light-surface-container-low`, 1px border, 24px radius): label **"Listener Interaction"**, H2 (headline-md) **"Send a Song Dedication or Prayer Request"**, text "Share a note with our broadcast team in Tagbilaran City. We read listener requests live on the air." Then the form:
  - **Your Name** (placeholder "e.g. Maria from Dauis")
  - **Request Type** select: Prayer Request · Song Dedication · Listener Greeting
  - **Message for the Studio** (textarea, 3 rows, placeholder "Write your prayer request or song dedication here...")
  - Button **"Send to Studio"** with a `Send` icon, and a success line **"Thank you! Received by our studio team."**
  - Labels are visible `<label for>` elements, not placeholders only.
- **Right card** (`bg-brand-navy`, white text): label **"Direct Studio Line"**, H3 **"Call Anchor Radio 106.9FM"**, text "Speak directly with our on-air team in Tagbilaran City for live prayer, dedications, or broadcast inquiries." Buttons: white pill **"0999-962-2239"** (`tel:09999622239`) and outline pill **"Follow on Facebook"** with an `ArrowUpRight` icon.

### 4.6 Footer (`bg-brand-footer`)
Three columns on `md`: emblem + **"Anchor Radio 106.9FM"** + "Tagbilaran City, Bohol" and "The best Christian music in Bohol, on the air across Bohol and streaming 24/7 worldwide." · **Studio Contact** (Studio Hotline: 0999-962-2239, Frequency: 106.9 FM, Tagbilaran City, Bohol) · **Station Links** (Listen Live, Program Lineup, Three Ways to Tune In, Song & Prayer Requests). Bottom line with a top border: **"© {current year} Anchor Radio 106.9FM. Broadcasting from Tagbilaran City, Bohol."** (compute the year in code). Add the optional church credit from section 8.

### 4.7 Caster player bar
Fixed to the screen bottom, hidden until someone taps a Listen Live or Play button. Use `CasterDock` and `ListenLiveButton` from `CASTER_PLAYER_IMPLEMENTATION.md`. Only one widget on the whole site.

---

## 5. Other radio pages

Every page uses the same `RadioHeader` and `RadioFooter`. Page heroes are **short navy bands** (pill header, label, H1, one sentence) and then reuse the home components. No page duplicates code.

| Route | Hero H1 | Content |
|---|---|---|
| `/lineup` | **Programs Through the Week** | Full lineup: the tab filter and the bento grid from 4.3 (all six shows), followed by a **"By day" summary** (two cards: Weekdays and Saturdays, listing show names and times) and a CTA band "Never miss a show. Follow Anchor Radio on Facebook." |
| `/tune-in` | **Three Ways to Tune In** | The three cards from 4.4, a larger **Play Live Radio** panel (console card, same behavior as the hero), and a short **FAQ** (shadcn `Accordion`): "What frequency is Anchor Radio?" (106.9 FM), "Can I listen outside Bohol?" (yes, online 24/7), "Does the stream work on my phone?" (yes, open this page and press Play Live Radio), "How do I request a song?" (use the Requests page or call 0999-962-2239). Keep answers short and factual; ask the owner before adding any detail not listed here. |
| `/requests` | **Send a Song Dedication or Prayer Request** | The form card from 4.5 and the Direct Studio Line card, plus a short note "We read listener requests live on the air." |
| `/about` | **Our Story** | "Sharing Christ-centered music and Scripture across Bohol." Two paragraphs: "Broadcasting from Tagbilaran City to every town across Bohol, Anchor Radio 106.9FM shares Christ-centered music, Scripture preaching, and practical Bible teaching with families at home and Boholanos worldwide." and a placeholder `[Short history: year started, coverage area]`. A navy **"106.9 FM Stereo · Bohol"** card with the hotline, a team photo slot, and the optional church credit (section 8). |

**Placeholder rule:** any text in `[square brackets]` is a placeholder. Keep it in `src/content/` and do not invent real content. No bracketed text may appear on the live site, so hide the section until the owner supplies the text.

---

## 6. Backend (Supabase)

- Table `listener_requests`: `id uuid pk default gen_random_uuid()`, `name text not null`, `type text not null check (type in ('prayer','dedication','greeting'))`, `message text not null`, `status text not null default 'new' check (status in ('new','read','aired','closed'))`, `created_at timestamptz default now()`.
- **RLS on, no public read.** Insert only through the route handler `POST /api/requests` with the server key. Validate with Zod (name 1–80 characters, message 1–600 characters, type from the list), add a hidden honeypot field, and rate-limit by IP. Return a clean success or error message (shown as the success line or an inline error, plus a `sonner` toast).
- Notification: email the studio when a request arrives (Resend or a Supabase webhook), using `CONTACT_NOTIFY_EMAIL`.
- Later (admin phase): a staff screen to list requests and mark them as aired. A `programs` table can replace `src/content/radio.ts`.
- Keep the existing church tables (`messages`, `download_leads`, `events`, `service_times`) untouched.

Environment variables stay as before (Supabase keys, `NEXT_PUBLIC_CASTER_PUBLIC_TOKEN`, `NEXT_PUBLIC_CASTER_CHANNEL_ID`, `CONTACT_NOTIFY_EMAIL`, `NEXT_PUBLIC_SITE_URL`). Remove `NEXT_PUBLIC_RADIO_STREAM_URL` and `RADIO_STATUS_URL` unless Cloud Plus is adopted.

---

## 7. Assets needed

Place in `/public/images/` and use `next/image`:

| File | Used for |
|---|---|
| `hero-studio.jpg` | hero background (reference `image_1.png`) |
| `console.jpg` | console card top image (reference `image_2.png`) |
| `anchor-radio-emblem.png` | station badge, header emblem, footer (the reference embeds the header emblem as base64; extract it with the snippet below) |
| `team.jpg` | `/about` team photo |

Extract the embedded emblem:

```bash
python3 - <<'EOF'
import re, base64
s = open("docs/reference/code_e45f77.html", encoding="utf-8").read()
m = re.search(r'data:image/(png|jpeg|webp);base64,([A-Za-z0-9+/=]+)', s)
open("public/images/anchor-radio-emblem." + ("jpg" if m.group(1)=="jpeg" else m.group(1)), "wb").write(base64.b64decode(m.group(2)))
EOF
```

Until the real photos are supplied, show `light-secondary-container` blocks. Get permission to use any people photos.

---

## 8. Church content in the radio site (owner decision)

The radio site is not a church site, but the radio is the ministry of Bible Baptist Church. Default behavior until the owner decides:
- The church pages exist at `/church/...` but are **not in the radio navigation**.
- The radio footer and `/about` have **one small line**: "Anchor Radio 106.9FM is a ministry of Bible Baptist Church, Dauis." with a link to `/church`.
- No church service times, Statement of Faith or PDF appear on the radio Home page.

---

## 9. Animations (GSAP, as in Phase 6)

Hero text stagger (badge, H1, paragraph, buttons, fade-up 0.6s `power3.out`), then the console card slides in. Live dot pulses with CSS. Bento cards and Tune In cards fade up on scroll (`ScrollTrigger`, `once: true`, stagger 0.08). Telemetry numbers do not animate. Filter changes use a short CSS fade. Wrap everything in `gsap.matchMedia()` and disable it for `prefers-reduced-motion`.

## 10. SEO, accessibility and performance

- Site title **"Anchor Radio 106.9FM | The Best Christian Music in Bohol"**, with page-specific titles and descriptions and Open Graph images.
- `RadioStation` JSON-LD (name, frequency 106.9 FM, area Bohol, telephone, `sameAs` Facebook) on `/`. Add `sitemap.ts` and `robots.ts`.
- One `<h1>` per page. Contrast of at least 4.5:1 (check light text over the hero photo overlay). Tabs and the mobile menu fully keyboard operable. Visible focus rings (`focus-visible:ring-2 ring-light-primary`). The request form has labels, error messages tied with `aria-describedby`, and a live region for the success line.
- Hero image with `priority`; the rest lazy loaded. Keep the first load light for mobile networks.
- Lighthouse mobile targets: Performance 90+, Accessibility 95+, SEO 100.

---

## 11. Implementation order (Codex)

1. **Preserve:** tag, move the church code into the route group and components folder, add redirects, confirm `pnpm build` passes.
2. **Foundations:** verify tokens and fonts, add `src/content/radio.ts`, shared `RadioHeader`, `RadioFooter`, `SectionLabel`, buttons.
3. **Player:** confirm `CasterDock` is mounted in the root layout and `ListenLiveButton` works from the new components.
4. **Home sections** in order: hero and console, telemetry strip, lineup, tune in, requests hub, footer.
5. **Other pages:** `/lineup`, `/tune-in`, `/requests`, `/about`.
6. **Backend:** `listener_requests` table, `/api/requests`, notifications.
7. **Polish:** GSAP, SEO, accessibility, performance. Run the `AGENTS.md` Rule 2 color searches.

## 12. Acceptance checklist

- [ ] `git tag church-site-v1` exists, and all church pages still work under `/church/...` with old URLs redirecting
- [ ] `/` matches the reference design at 1280px and stacks cleanly on mobile with a working hamburger menu
- [ ] Play Live Radio and every Listen Live button open the Caster bar, and audio continues across pages; no fake "Now Playing" text, and no second widget
- [ ] The tab filter works by mouse and keyboard, and "6 Shows" comes from the data
- [ ] The request form saves to `listener_requests`, blocks spam, and shows the success message
- [ ] `/lineup`, `/tune-in`, `/requests`, `/about` are built from the shared components with no duplicated markup
- [ ] No `[placeholder]` text or empty grey photo blocks on the live site
- [ ] Only design tokens are used, and the green search is clean
- [ ] `lint`, `typecheck` and `build` pass, and Lighthouse targets are met

## 13. Open questions for the owner

1. **Domain and name:** should the radio site live on `baptistbohol.org`, or on a new Anchor Radio domain (with the church site at `/church`)?
2. Should the church site stay publicly reachable at `/church`, or be hidden for now?
3. Is the one-line "ministry of Bible Baptist Church, Dauis" credit in the footer and `/about` approved?
4. Confirm the six programs, times and presenters, and that "Tagbilaran City" is the correct studio location.
5. Provide the studio and console photos, the emblem file, a team photo and a short station history (start year, coverage area).
6. Will the station upgrade to Caster.fm Cloud Plus later for the fully custom console (volume slider and live now-playing)?
7. Who receives the email for song dedications and prayer requests?
