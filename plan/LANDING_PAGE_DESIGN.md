# Landing Page – Final Design Spec (Bible Baptist Church, Dauis)

This file describes the screen **"Landing Page (New Design)"** on the design canvas. Build the Home page (`/`) exactly like it.

**How it fits with the other files**
- `CODEX_IMPLEMENTATION.md`: stack, phases, other pages, Supabase, SEO.
- `CASTER_PLAYER_IMPLEMENTATION.md`: the radio player. **It wins on anything about the player.**
- `LANDING_PAGE_REDESIGN.md`: earlier brief based on the reference file. **This file replaces it where they differ** (the hero radio card and the page background colors).
- Keep the uploaded reference `code.html` at `docs/reference/code.html` for visual comparison.

Stack: Next.js (App Router) + TypeScript, Tailwind CSS, shadcn/ui, GSAP, Supabase, Vercel.

---

## 1. Design tokens

Add to `tailwind.config.ts` (names follow the reference file).

| Token | Hex | Use |
|---|---|---|
| `brand-navy` | `#0C3D7A` | hero background, big numbers |
| `brand-banner` | `#1843AD` | gospel download card |
| `brand-footer` | `#072B53` | footer |
| `light-primary` | `#1353D8` | buttons, labels, active tab, logo mark, Caster color |
| `light-primary-container` | `#EBF1FF` | time chips |
| `light-secondary-container` | `#D7E3FF` | light text on navy, photo placeholder |
| `light-surface-container-low` | `#F6F9FE` | Ministries section background |
| `light-surface-container` | `#EEF4FB` | tab switch, guide box, stat tiles, Visit section background |
| `light-outline-variant` | `#DCE4F0` | all borders and dividers |
| `light-on-surface` | `#1B2433` | body text |
| `light-on-surface-variant` | `#5A6577` | secondary text |

- **Fonts** (`next/font/google`): **Inter** 500, 600, 700 for headings, labels, buttons and nav. **Work Sans** 400, 500, 600 for paragraphs. Expose as `--font-inter` and `--font-worksans`.
- **Type scale:** H1 48/54 bold, letter-spacing -1px (mobile 30/36). H2 36/42 semibold (mobile 26/32). H3 20/28 semibold. Body 15/24. Large body 18/28. Label: 12px, bold, uppercase, letter-spacing 1.2px, color `light-primary`.
- **Radius:** cards 24px, pills and buttons fully rounded, small chips 6px, logo mark 10px.
- **Shadows:** pill header `0 8px 24px rgba(0,0,0,.15)`. Bottom player bar `0 -4px 16px rgba(0,0,0,.1)`.
- **Container:** `max-w-6xl` (1152px) with 32px side padding. Section spacing 64px top and bottom.
- Do **not** use green. Do not add dark mode.

### Buttons
| Variant | Style |
|---|---|
| Primary | `#1353D8` background, white text, Inter 600 14px, padding 12px 24px, fully rounded, hover `#0C3D7A` |
| On dark (white) | white background, `#1B2433` text |
| Outline on dark | transparent, 1px `#DCE4F0` border, white text |

### Icons
Use `lucide-react`, not the Material Symbols font: `ArrowRight`, `Play`, `Phone`, `Navigation`, `Clock`, `Hand`, `BookOpen`, `MapPin`.

---

## 2. Page structure (top to bottom)

### 2.1 Hero (navy)
Section background `#0C3D7A`, white text, padding `24px 0 64px`.

**Floating pill header** (white, fully rounded, 1px `#DCE4F0` border, padding 12px 24px, large soft shadow, 48px gap below it):
- Left: 40px blue logo mark with "B" (replace with the real logo when supplied) + "Bible Baptist Church" (Inter 600 16px) and "Dauis, Bohol" (secondary text).
- Right: nav links **Visit, Listen, Beliefs, Contact** (Inter 600 14px) + primary pill button **Plan Your Visit**.
- Routes: `/visit`, `/listen`, `/beliefs`, `/contact`, and the button goes to `/visit`.
- **Mobile:** below `lg`, links collapse into a shadcn `Sheet` opened by a hamburger. Keep "Plan Your Visit" inside the sheet.

**Two-column grid** (equal columns, 32px gap, vertically centered; one column on mobile):

*Left column* (24px vertical gaps):
1. Badge pill, `#1353D8` background, white label text: **"Sundays at 10:00 AM · Totolan, Dauis"**
2. H1: **"Striving together for the faith of the gospel."**
3. Paragraph (18/28, color `#D7E3FF`, max-width 480px): "A welcoming Bible-believing church family in Bohol. Join us in person this Sunday or tune in live anytime on Anchor Radio 106.9FM."
4. Buttons: white **"Plan Your Visit →"** and outline **"Service Times"** (scrolls to the schedule section).

*Right column* (16px gap):
1. Congregation photo, 320px high, rounded 24px, `object-cover`. Placeholder `#D7E3FF` until the real photo is supplied.
2. **Radio card** (white, 24px radius, 16px padding, row layout, text `#1B2433`):
   - Left: 56px square blue emblem with "106.9" (replace with the Anchor Radio emblem image), label **"On Air · 106.9 FM"**, title **"Anchor Radio Live"**.
   - Right: primary pill button **"▶ Listen Live"**. It opens the Caster player bar (see section 3).
   - There is **no custom play/pause, no volume slider**. Those belong to Caster's widget.

### 2.2 Weekly Gatherings (white background)
Two columns, 7fr + 5fr, 32px gap, aligned to the top (stacked on mobile).

*Left:*
- Header row: label **"Worship With Us"**, H2 **"Weekly Gatherings"**, and on the right a **pill tab switch** (container `#EEF4FB`, 1px border, 4px padding). Active tab "Sundays" has a `#1353D8` pill with white text; "Midweek" is inactive grey. Build with shadcn `Tabs` (keyboard accessible).
- Panel: white card, 24px radius, 1px border, rows separated by 1px dividers. Each row (padding 16px 24px): **time chip** (96px wide, centered, `#EBF1FF` background, `#1353D8` text, 6px radius, Inter 600 14px) + title (Inter 600 16px) on the left, a short note on the right in secondary color.

| Time | Title | Note |
|---|---|---|
| 9:00 AM | Sunday School | All ages |
| 10:00 AM | Divine Worship | Main Sanctuary |
| 2:30 PM | Youth Fellowship | A.B.L.E. Youth |
| 3:00 PM | Married Department | Couples fellowship |
| 6:00 PM | Evening Worship | Main Sanctuary |

- **Midweek tab rows:** day label in blue + title, with the time on the right: Wednesday Midweek Worship, Thursday Youth Bible Study, Friday Prayer Meeting, Saturday Music Ministers, all **6:00 PM**.

*Right:* guide box, `#EEF4FB` background, 1px border, 24px radius, 32px padding, 20px gaps. Label **"First Time Here?"**, H3 (24px) **"What to expect on Sunday"**, then three items, each with a 36px white rounded icon tile and a bold title with text:
1. **Warm Welcome**: Arrive 15 minutes early; greeters will help you find a seat.
2. **Bible-Centered Worship**: Congregational hymns and clear preaching from Scripture.
3. **Easy to Find**: Hontanosas Rd., Zone 1, Totolan, Dauis, Bohol.

### 2.3 Our Ministries (background `#F6F9FE`)
- Header row: label **"Our Ministries"**, H2 **"Serving Bohol together"**, and a right-aligned paragraph (max 380px): "From youth discipleship and campus outreach to 24/7 gospel broadcasting across the province."
- **Row 1: two large cards** (equal columns, 24px gap). White card, 24px radius, 1px border, image on top (200px high), then 24px padding with label, H3 and paragraph:
  - label "Sundays · 2:30 PM" / **A.B.L.E. Youth Fellowship** / Equipping young people in Dauis through Scripture study, fellowship, and service.
  - label "Broadcast Ministry" / **Anchor Radio 106.9 FM** / Sharing Christ-centered preaching, hymns, and daily encouragement across Bohol. (Link to `/listen`.)
- **Row 2: three smaller cards** (24px gap above). Image 130px high, 20px padding, H3 at 18px:
  - **On Point Media**: Audio, livestreaming, and worship production.
  - **Extension Bible Class**: Weekly neighborhood Bible teaching in nearby barangays.
  - **A.B.L.E. Campus Ministry**: Reaching high school and college students with the gospel.
- Photos: use the files in section 5 with `next/image`; show `#D7E3FF` blocks until supplied.

### 2.4 Supported Missions (white background)
Two columns, 32px gap, vertically centered.
- *Left:* label **"Global & Local Outreach"**, H2 **"Supported Missions"**, paragraph "Partnering with faithful missionaries across the Philippines and around the world.", then three stat tiles (`#EEF4FB`, 18px radius, 20px padding, centered, big number Inter 700 36px in `#0C3D7A`): **86 Foreign · 20 Local · 106 Total**. Keep these numbers in `src/content/missions.ts`. Optional GSAP count-up.
- *Right:* dark card `#1843AD`, white text, 24px radius, 40px padding, 16px gaps: label **"Your New Life in Christ"** (color `#D7E3FF`), H2 (32px) **"Discover the hope of Jesus."**, paragraph "Learn about the Bible's message of salvation in our free study guide.", white button **"Download Free PDF →"**. Connect to the PDF and lead form from Phase 5 (name and phone optional, with "Skip and download").

### 2.5 Visit & Contact (background `#EEF4FB`)
Two columns, 32px gap, vertically centered.
- *Left:* label **"Come Say Hello"**, H2 **"We'd love to welcome you."**, address "Hontanosas Rd., Zone 1, Totolan, Dauis, Bohol PH 6339", buttons: primary **"Get Directions"** (real Google Maps link for Totolan, Dauis) and white-with-border **"Call 038-427-5091"** (`tel:0384275091`).
- *Right:* white card, 24px padding, label **"Direct Lines"** and three rows (12px vertical padding, divider between): **Church Office 038-427-5091**, **Pastor 0998-456-5291**, **Anchor Radio 0999-962-2239**. Each number is a `tel:` link.

### 2.6 Footer (`#072B53`)
Text `#D7E3FF`, padding `32px 0` (extra bottom padding so the player bar never covers it).
- Row 1: logo mark + **"Bible Baptist Church, Dauis"** (white) on the left; links on the right: Visit (`/visit`), Listen (`/listen`), Ministries (scroll), Bible Way to Heaven (`/gospel`), Anchor Radio on Facebook (`https://www.facebook.com/anchorradio1069fm`, new tab, `rel="noopener noreferrer"`).
- Row 2: "© {current year} Bible Baptist Church, Dauis. All are welcome." (compute the year in code).

### 2.7 Bottom player bar (fixed to the screen bottom)
This is Caster.fm's widget, shown only after someone taps **Listen Live**. The mock in the design shows a white bar with a blue play circle, label "Live · Caster.fm player", "Anchor Radio 106.9FM", a progress or volume bar, and "Minimize". The real widget looks somewhat different. Build it with `CasterDock` from `CASTER_PLAYER_IMPLEMENTATION.md`. Do not draw your own controls.

---

## 3. Listen Live behavior

1. Visitor taps **Listen Live** (hero radio card, `/listen`, mobile bar).
2. The Caster player bar slides up from the bottom.
3. Visitor presses play in the bar (browsers block audio that starts on its own, so two taps are expected).
4. Audio keeps playing while the visitor browses other pages, because the dock lives in the root layout.
5. **Minimize** hides the bar and does not stop the audio. Pausing in the widget stops it.
6. Never autoplay.

Env variables: `NEXT_PUBLIC_CASTER_PUBLIC_TOKEN` and `NEXT_PUBLIC_CASTER_CHANNEL_ID` (values are in `CASTER_PLAYER_IMPLEMENTATION.md`).

---

## 4. Components and content files

```
src/components/landing/
  PillHeader.tsx        # desktop pill + mobile Sheet
  Hero.tsx
  RadioCard.tsx         # uses ListenLiveButton
  ScheduleTabs.tsx      # shadcn Tabs
  FirstTimeGuide.tsx
  MinistriesBento.tsx
  MissionsStats.tsx
  GospelCard.tsx
  VisitHub.tsx
  LandingFooter.tsx
src/components/player/ CasterDock.tsx · ListenLiveButton.tsx
src/content/ services.ts · ministries.ts · missions.ts
```

Keep all copy in typed arrays in `src/content/` (not hard-coded in JSX) so Supabase can feed it later.

## 5. Assets needed from the church

Place in `/public/images/` and use `next/image` with `width`, `height` and `alt`:

| File | Used for |
|---|---|
| `hero-congregation.jpg` | hero photo |
| `ministry-youth.jpg` | A.B.L.E. Youth Fellowship |
| `ministry-radio.jpg` | Anchor Radio |
| `ministry-media.jpg` | On Point Media |
| `ministry-bible-class.jpg` | Extension Bible Class |
| `ministry-campus.jpg` | A.B.L.E. Campus Ministry |
| `anchor-radio-emblem.png` | radio card emblem |
| `logo.png` | pill header and footer (replaces the "B" mark) |

Get permission to use the photos.

## 6. Animations (GSAP, as in Phase 6)

- Hero: stagger badge, H1, paragraph and buttons (fade-up, 0.6s `power3.out`), then the photo and radio card.
- Sections and cards: fade-up on scroll with `ScrollTrigger` (`once: true`, stagger 0.08).
- Mission numbers: count up when visible.
- Tab change: simple CSS fade.
- Wrap all of it in `gsap.matchMedia()` and turn it off for `prefers-reduced-motion`. Animate only `transform` and `opacity`.

## 7. Accessibility and performance

- Text contrast of at least 4.5:1 (check `#D7E3FF` text on navy). One `<h1>`. Visible focus rings (`focus-visible:ring-2 ring-light-primary`). Tabs and the mobile menu fully keyboard operable.
- Hero photo with `priority`; other images lazy loaded.
- Test at 360px, 768px, 1024px and 1280px.
- Lighthouse mobile targets: Performance 90+, Accessibility 95+.

## 8. Acceptance checklist

- [ ] Home matches the "Landing Page (New Design)" screen at 1280px, and stacks cleanly on mobile
- [ ] Pill header works on mobile (Sheet menu) and all links go to real routes
- [ ] Tabs switch between Sundays and Midweek by mouse and keyboard
- [ ] Listen Live opens the Caster bar, and audio continues across pages
- [ ] Download PDF saves the lead or lets the visitor skip, then downloads the file
- [ ] No `[placeholder]` text or grey photo blocks on the live page
- [ ] `lint`, `typecheck` and `build` pass, and Lighthouse targets are met

## 9. Open questions for the owner

1. Hero badge: **10:00 AM** (worship, used here) or 9:00 AM (Sunday School)?
2. The six photos, the Anchor Radio emblem and the church logo.
3. Are the mission numbers (86 foreign, 20 local, 106 total) current?
4. Should the other pages also use these new colors? (Recommended, so every page matches.)
