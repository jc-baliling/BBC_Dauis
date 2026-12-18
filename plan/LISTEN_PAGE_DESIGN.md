# Listen Page – Final Design Spec (`/listen`)

Build the `/listen` page exactly like the screen **"Listen Live"** on the design canvas. It follows the layout of the uploaded reference `code_1.html` but uses **our colors** (the same blue and white tokens as the landing page).

**Related files**
- `LANDING_PAGE_DESIGN.md`: shared design tokens, buttons, the pill header and footer. **Reuse those components. Do not rebuild them.**
- `CASTER_PLAYER_IMPLEMENTATION.md`: the radio player. **It wins on anything about the player.**
- `CODEX_IMPLEMENTATION.md`: stack, phases, Supabase, SEO. This file **replaces** the old `/listen` description there.
- Keep the reference at `docs/reference/code_1.html` for visual comparison. Do not copy its inline script (it is a fake play toggle) or its Material Symbols font.

Stack: Next.js (App Router) + TypeScript, Tailwind CSS, shadcn/ui, GSAP, Supabase, Vercel.

---

## 1. Design rules

- **Tokens, fonts, radius, shadows and buttons:** identical to section 1 of `LANDING_PAGE_DESIGN.md` (navy `#0C3D7A`, primary `#1353D8`, banner `#1843AD`, footer `#072B53`, surfaces `#F6F9FE` and `#EEF4FB`, border `#DCE4F0`). Inter for headings and labels, Work Sans for paragraphs. **No green.**
- Section spacing 64px, container `max-w-6xl` with 32px side padding.
- Icons from `lucide-react`: `Play`, `Radio`, `Mic`, `BookOpen`, `Moon`, `HeartPulse`, `Music`, `GraduationCap`, `Podcast`, `Globe`, `ArrowUp`, `ArrowUpRight`, `ArrowRight`, `Phone`, `CalendarDays`.
- Nav item **Listen** is highlighted in `#1353D8` on this page.

---

## 2. Sections (top to bottom)

### 2.1 Hero (navy `#0C3D7A`)
Same floating white pill header as the landing page, with **Listen** active. Then a two-column grid (equal columns, 32px gap, vertically centered, stacked on mobile).

*Left column* (24px gaps):
1. Badge pill (`#1353D8`, white): **"● On Air · 106.9 FM · Tagbilaran City"**
2. H1: **"The best Christian music in Bohol, streaming live."**
3. Paragraph (18/28, `#D7E3FF`, max 480px): "The radio ministry of Bible Baptist Church in Dauis, broadcasting across Bohol on 106.9FM and streaming online for Boholanos anywhere in the world."
4. Buttons: white **"▶ Listen Live"** and outline **"Program Schedule"** (scrolls to the programs section).

*Right column* (16px gap):
1. Studio photo, 288px high, rounded 24px (`images/listen-studio.jpg`, placeholder `#D7E3FF` until supplied).
2. **Radio card** (white, 24px radius, 16px padding): 56px blue emblem "106.9" (use the Anchor Radio emblem image when supplied), label **"Live Stream · 106.9 FM"**, title **"Anchor Radio Live"**, secondary text **"Tagbilaran City, Bohol"**, and a primary pill button **"▶ Listen Live"** on the right.
   - **No custom play/pause button and no volume slider.** On the free Caster.fm plan those belong to Caster's widget. The reference file's volume control and fake status text must not be built.

### 2.2 Programs Through the Week (white)
- Header row: label **"Weekly Broadcast Lineup"**, H2 **"Programs Through the Week"**, and on the right a **pill tab filter** (container `#EEF4FB`, 1px border, 4px padding): **All Programs · Weekdays · Saturdays**. Active tab = `#1353D8` with white text.
- Build with shadcn `Tabs` (`role="tablist"`, arrow-key navigation). Filtering is client-side: each program has `days: "weekday" | "saturday"`. "All Programs" shows everything.
- Grid: **3 columns** desktop, 2 tablet, 1 mobile, 24px gap, cards stretch to equal height.
- **Program card:** background `#F6F9FE`, 1px `#DCE4F0` border, 24px radius, 24px padding, hover adds a soft shadow. Top row: time chip (`#EBF1FF` background, `#00297A` text, fully rounded, 12px uppercase bold, tabular numbers) on the left and a 36px navy circle with an icon on the right. Then the program title (H3 20px), the presenter line (Inter 600 14px, `#1353D8`) and a description (secondary text). At the bottom, separated by a 1px top border: a small blue `Radio` icon + category label (12px uppercase).

Content (keep in `src/content/programs.ts`):

| Time | Program | Presenter | Description | Category | Days | Icon |
|---|---|---|---|---|---|---|
| Mon–Fri · 2:00 PM | The Baptist Voice | With Bro. John Paul | Afternoon Scripture preaching, encouragement, and gospel truth for families across Bohol. | Weekday Teaching | weekday | Mic |
| Mon–Fri · 7:00 – 8:30 PM | What the Bible Says | With Bro. Jyro | Evening verse-by-verse Bible study and practical answers from God's Word. | Evening Bible Study | weekday | BookOpen |
| Mon–Fri · 10:00 PM | Evening Echoes | With Bro. Sam & Bro. Gian | Late-night Christian music, listener reflections, and peaceful devotionals before rest. | Nightly Devotional | weekday | Moon |
| Saturday · 10:00 AM | Medical Matters | With Nurse Beth | Trusted family health guidance, wellness tips, and compassionate care insights. | Saturday Wellness | saturday | HeartPulse |
| Saturday · 12:00 NN | Old Timers | With Tita Mel | Beloved classic hymns, timeless gospel songs, and warm midday fellowship. | Classic Hymns | saturday | Music |
| Saturday · 5:00 PM | Education for Life | With Sir Jun | Biblical wisdom for students, parents, and lifelong learners in our community. | Community Learning | saturday | GraduationCap |

The schedule comes from the owner's reference file. Ask the owner to confirm it before launch, and keep it editable (Supabase `programs` table in the admin phase).

### 2.3 Three Ways to Tune In (background `#F6F9FE`)
- Header row: label **"Listen Wherever You Are"**, H2 **"Three Ways to Tune In"**, and a right-aligned paragraph (max 380px): "Whether you're driving through Bohol or listening from overseas, Anchor Radio is always one tap away."
- Three equal cards (white, 24px radius, 24px padding, min-height 180px, content spaced top and bottom). Each has a 36px light-blue icon circle with a label (`#1353D8`, 12px uppercase), an H3, a paragraph, and a footer line (Inter 600 14px, `#1353D8`):
  1. **01 · On the Radio**: **FM 106.9**: "Tune any FM radio receiver to 106.9 anywhere across Bohol." Footer: "Tagbilaran City Signal" (text only).
  2. **02 · Online Stream**: **Listen Live Here**: "Press Listen Live to stream on your phone or computer worldwide." Footer link: **"Open the live player ↑"**. This **opens the Caster player bar** (`ListenLiveButton`). It does not scroll.
  3. **03 · On Facebook**: **Anchor Radio 106.9FM**: "Follow our page for full program schedules, announcements, and live video updates." Footer link: **"Open Facebook ↗"** to `https://www.facebook.com/anchorradio1069fm` (new tab, `rel="noopener noreferrer"`).

### 2.4 Our Story (white)
Two columns, 32px gap, vertically centered.
- *Left:* label **"Our Story"**, H2 **"Sharing Christ-centered music and Scripture across Bohol."**, two paragraphs:
  1. "Broadcasting from Tagbilaran City to every town across Bohol, Anchor Radio 106.9FM is the broadcast outreach of Bible Baptist Church in Dauis."
  2. "Our mission is to share Christ-centered music, Scripture preaching, and practical Bible teaching with families at home and Boholanos worldwide."
- *Right:* a navy card (`#0C3D7A`, white text, 24px radius, 32px padding) with label **"Frequency"**, big **"106.9"** (48/54 Inter 700) and **"FM Stereo · Bohol"** on the left, and label **"Radio Hotline"** with `tel:` link **0999-962-2239** on the right. Below it a 200px-high rounded photo of the media team (`images/listen-media-team.jpg`, placeholder until supplied).

### 2.5 Connect & Visit hub (background `#EEF4FB`)
Two equal white cards (24px radius, 32px padding, min-height 220px, content spaced top and bottom):
1. Label **"In-Person Worship"**, H3 (24px) **"Join us this Sunday in Dauis"**, text "Sunday worship begins at 10:00 AM at Hontanosas Rd., Zone 1, Totolan, Dauis.", button **"Plan Your Visit →"** (`/visit`).
2. Label **"Listener Support"**, H3 **"Call or message the radio team"**, text "Reach Anchor Radio 106.9FM for prayer requests, song dedications, or ministry inquiries.", buttons **"Call 0999-962-2239"** (`tel:09999622239`) and white-with-border **"Message on Facebook"** (the Anchor Radio Facebook page).

### 2.6 Footer (`#072B53`)
Three columns (2fr, 1fr, 1fr): logo mark + "Bible Baptist Church, Dauis" + address; **Call Us** (Church 038-427-5091, Pastor 0998-456-5291, Anchor Radio 0999-962-2239); **Explore** (Visit `/visit`, Listen `/listen`, Beliefs `/beliefs`, Contact `/contact`, Bible Way to Heaven `/gospel`, Anchor Radio on Facebook). Bottom line: "© {current year} Bible Baptist Church, Dauis. All are welcome." (compute the year in code). Extra bottom padding so the player bar never covers it.
Use the same `LandingFooter` component as the landing page.

### 2.7 Bottom player bar
Caster.fm's widget, hidden until someone taps **Listen Live**. The design shows a white bar with a blue play circle, "Live · Caster.fm player", "Anchor Radio 106.9FM", a progress bar and "Minimize" as a mock. Build the real thing with `CasterDock` and `ListenLiveButton` from `CASTER_PLAYER_IMPLEMENTATION.md`. Do not draw custom controls.

---

## 3. Listen Live behavior on this page

All three "Listen Live" buttons (hero, radio card, "Open the live player") call `useCasterDock().setOpen(true)`.
1. The Caster bar slides up.
2. The visitor presses play inside the bar (two taps in total, since browsers block autoplay).
3. Audio keeps playing across pages. **Minimize** hides the bar without stopping the audio.
4. Never autoplay.

Env variables: `NEXT_PUBLIC_CASTER_PUBLIC_TOKEN` and `NEXT_PUBLIC_CASTER_CHANNEL_ID`.

---

## 4. Components and files

```
src/app/(site)/listen/page.tsx
src/components/listen/
  ListenHero.tsx
  ProgramsSection.tsx     # shadcn Tabs filter + ProgramCard
  ProgramCard.tsx
  TuneInCards.tsx
  OurStory.tsx
  ConnectHub.tsx
src/components/landing/ PillHeader.tsx · LandingFooter.tsx   (reuse)
src/components/player/ CasterDock.tsx · ListenLiveButton.tsx (reuse)
src/content/programs.ts   # the table in section 2.2
```

Reusable pieces (pill header, footer, buttons, section labels) must be shared with the landing page, not copied.

## 5. Assets needed from the church
`images/listen-studio.jpg` (studio or microphone photo), `images/listen-media-team.jpg` (media team), the Anchor Radio emblem (`anchor-radio-emblem.png`), and the church logo. Use `next/image` with real `width`, `height` and `alt`. Show `#D7E3FF` blocks until the photos are supplied.

## 6. Animations (GSAP, as in Phase 6)
Hero text stagger (fade-up 0.6s `power3.out`), then the photo and radio card. Program cards and Tune In cards fade up on scroll (`ScrollTrigger`, `once: true`, stagger 0.08). On a filter change, cards fade with a short CSS transition, no layout jump. Wrap everything in `gsap.matchMedia()` and disable it for `prefers-reduced-motion`.

## 7. Accessibility and SEO
One `<h1>`. Tabs keyboard operable. Contrast of at least 4.5:1 (check `#D7E3FF` on navy). Page metadata: title "Listen Live – Anchor Radio 106.9FM | Bible Baptist Church Dauis" with a matching description. Add `RadioStation` JSON-LD (name, frequency 106.9 FM, area Bohol, phone, Facebook URL).

## 8. Acceptance checklist
- [ ] `/listen` matches the "Listen Live" design screen at 1280px and stacks cleanly on mobile
- [ ] Program filter works by mouse and keyboard, and all six programs show under "All Programs"
- [ ] All Listen Live buttons open the Caster bar, and audio continues across pages
- [ ] Facebook, tel and Plan Your Visit links work
- [ ] No placeholder photo blocks or text on the live page
- [ ] `lint`, `typecheck` and `build` pass, and Lighthouse mobile Performance is 90+, Accessibility 95+

## 9. Open questions for the owner
1. Confirm the six programs, times and presenters (taken from the reference file).
2. Is "Tagbilaran City" the correct broadcast location, as in the reference?
3. Provide the studio and media-team photos and the Anchor Radio emblem.
4. Should the program schedule be editable by staff through an admin page later?
