# Our Story Page – Final Design Spec (`/about`, labeled "Our Story")

Build the radio site's **Our Story** page from the updated reference `code_a3d5fa.html`. It **replaces** the short placeholder "Our Story / `/about`" description in `ANCHOR_RADIO_SITE_DESIGN.md` section 5 (and the placeholder `[Short history]` text). Colors, fonts and tokens stay exactly as in the project.

**Related files**
- `ANCHOR_RADIO_SITE_DESIGN.md`: radio site structure, shared content, routes. Read it first.
- `ANCHOR_RADIO_MOBILE_DESIGN.md`: mobile header, bottom tab bar and breakpoints. This page uses them below `lg`.
- `CASTER_PLAYER_IMPLEMENTATION.md`: the free Caster.fm player. **It wins on anything about the player.**
- `AGENTS.md`: **read `globals.css` for the color scheme before styling.** Tokens only, no hard-coded colors.
- Keep the reference at `docs/reference/code_a3d5fa.html`. Do not copy its inline scripts, Tailwind CDN tags or the Material Symbols font. Its links to sibling `.html` files become real routes (section 8).

Stack: Next.js (App Router) + TypeScript, Tailwind CSS, shadcn/ui, GSAP, Supabase, Vercel.

---

## 1. Design rules

- Tokens are the project's existing blue and white set (`brand-navy #0C3D7A`, `brand-footer #072B53`, `light-primary #1353D8`, `light-primary-container #EBF1FF`, `light-on-primary-container #00297A`, `light-secondary-container #D7E3FF`, `light-surface #FFFFFF`, `light-surface-container-low #F6F9FE`, `light-outline #8A94A6`, `light-outline-variant #DCE4F0`, `light-on-surface #1B2433`, `light-on-surface-variant #5A6577`). **Verify them in `globals.css`; do not add or change colors. No green.**
- Fonts: Inter for headings, labels and buttons, Work Sans for paragraphs.
- Desktop type: H1 `display-lg` 64/68 bold, letter-spacing -1.5px (mobile 32/38) · section H2 `display-md` 48/54 bold (mobile 30/36) · chapter H3 `headline-lg` 36/42 semibold (mobile 26/32) · body 15/24 to 18/28 · label-sm 12/16 bold uppercase, letter-spacing 1.2px.
- Radius: cards `rounded-xl` (24px), buttons and pills `rounded-full`. Container `max-w-6xl`. Card padding `gutter-xl` (32px) on desktop, 20px on mobile. Section spacing: hero `py-section`, main `py-16`.
- Icons from `lucide-react`: `Phone`, `BookOpen`, `Play`, `ArrowDown`, `Church`, `Radio`, `Globe`, `Megaphone`.
- Nav item **Our Story** is highlighted `light-primary` on this page.

---

## 2. Sections (desktop, top to bottom)

### 2.1 Heritage hero (navy)
- Section `relative bg-brand-navy text-white overflow-hidden`. Background photo `images/story-hero.jpg` (broadcast studio in Dauis, Bohol) at **20% opacity**, `object-cover`, plus an overlay `bg-brand-navy` at **80% opacity**. Use `next/image` with `priority` and descriptive `alt`.
- **Floating pill header** (shared `RadioHeader`): white, fully rounded, 1px `light-outline-variant` border, emblem + **"Anchor Radio"** / **"106.9 FM · Bohol"**, links **Listen Live · Lineup · Tune In · Our Story · Requests**, and a primary phone pill **"0999-962-2239"** (`tel:09999622239`). **This version adds "Our Story" to the main navigation on every radio page.** Mobile: the sticky header drawer and bottom tab bar from `ANCHOR_RADIO_MOBILE_DESIGN.md`.
- **12-column grid** (`lg:grid-cols-12`, items centered; one column on mobile):
  - **Left, 7 columns** (24px gaps):
    1. Pill (`bg-brand-footer`, 1px `light-outline` border, `light-secondary-container` text, `BookOpen` icon, label-sm): **"Our Story · Dauis, Bohol"**
    2. H1: **"A Voice of Faith Across Bohol"** (`text-balance`)
    3. Paragraph (max-w-2xl, `light-secondary-container`): "Every broadcast that goes out on Landmark Radio 106.9 FM carries forward a vision that began decades ago in the heart of Dauis, Bohol. Our station is a living testament to God’s faithfulness and the lifelong ministry of our pioneer pastor, the late Pastor Richard Casicas Famador."
    4. Buttons: white pill with a 32px blue circle and `Play` icon **"Listen Live 106.9 FM"**, and outline pill (1px `light-outline-variant`, white text, `ArrowDown` icon) **"Read the Journey"** that scrolls to `#story-chapters`.
  - **Right, 5 columns: memorial portrait figure** (white card, `rounded-xl`, overflow hidden, 1px `light-outline-variant` border, large shadow):
    - Image `images/pioneer-pastor.jpg`, **384px high**, `object-cover object-top`, alt "Portrait of the late Pastor Richard Casicas Famador, pioneer pastor".
    - Caption (padding 16–24px, top border): label **"In Loving Memory · Pioneer Pastor"** (label-sm, `light-primary`), name **"Pastor Richard Casicas Famador"** (title-lg), and **"Called home to be with the Lord · September 26, 2020"** (`light-on-surface-variant`).
- **Heritage milestone strip** (inside the hero, below the grid): a 3-column card (`md:grid-cols-3`, one column on mobile), `bg-brand-footer`, 1px `light-outline` border, `rounded-xl`, with dividers between cells. Each cell: 44px round `light-primary` icon tile with a white icon, a label (label-sm, `light-secondary-container`) and a title (title-md, white):
  1. `Church` · **"Early 1980s"** · **"Pioneered in Totolan, Dauis"**
  2. `Radio` · **"2019 Launch"** · **"Bohol’s First Christian FM"**
  3. `Globe` · **"Continuing Today"** · **"On Air & Online Worldwide"**

### 2.2 Heritage & Mission – story chapters (white, `id="story-chapters"`)
Section `bg-light-surface py-16`, container `max-w-6xl`, large vertical gap (48px) between blocks.

**Section header** (column on mobile, row with items at the bottom on `md`, 1px bottom border `light-outline-variant`, bottom padding): label **"Heritage & Mission"** (label-sm, `light-primary`), H2 **"From Dauis to the Airwaves"**, and on the right a paragraph (max-w-md, `light-on-surface-variant`): "Four decades of ministry, Christian education, and Gospel broadcasting across Bohol and beyond."

**Chapter 1 – text left, image right.** Article `grid lg:grid-cols-12`, gap 32px, items centered, `bg-light-surface-container-low`, 1px `light-outline-variant` border, `rounded-xl`, padding 32px.
- Left (7 columns): number badge **01** (32px round, `light-primary-container` background, `light-on-primary-container` text, label-sm) + label **"Early 1980s · Totolan, Dauis"** (label-sm, `light-primary`); H3 **"Answering the Call in Dauis"**; two paragraphs (`light-on-surface-variant`).
- Right (5 columns): figure (`rounded-xl`, overflow hidden, 1px border, white) with image `images/story-church.jpg` (**288px high**, `object-cover`) and caption **"Bible Baptist Church & Landmark Baptist Christian Academy · Totolan, Dauis"**.

**Chapter 2 – image left, text right** (same grid). Background `light-surface` (white) with a 1px border and `shadow-sm`. Image figure (`lg:col-span-5`, first in the DOM, `lg:order-1`, background `light-surface-container-low`) with `images/story-studio.jpg` (288px high) and caption **"Landmark Radio 106.9 FM Studio · Bohol’s first Christian & digital FM"**. Text (`lg:col-span-7`, `lg:order-2`): badge **02**, label **"2019 · Landmark Radio 106.9 FM"**, H3 **"Launching Bohol’s First Christian FM Station"**, two paragraphs. On mobile the image comes first, then the text.

**Chapter 3 – full-width navy feature.** Article `relative rounded-xl overflow-hidden bg-brand-navy text-white`, padding 32px, background photo `images/story-congregation.jpg` at **15% opacity**, `object-cover`. Content (column, 24px gaps): badge **03** (32px round, `bg-brand-footer`, 1px `light-outline`, `light-secondary-container` text) + label **"Continuing the Mission"**; H3 **"A Legacy That Lives On"** (white); a **two-column** text block on `lg` (one column on mobile, `light-secondary-container` text); a top-bordered row (1px `light-outline`) with, on the left, a 40px round icon tile (`Megaphone`, `bg-brand-footer`, border) + **"Pastor James O. Famador"** (title-md, white) and **"Continuing the ministry & broadcast team in Dauis, Bohol"** (`light-secondary-container`), and on the right a white pill button **"Listen Live on 106.9 FM"** with a `Play` icon.

### 2.3 Footer (`bg-brand-footer`)
Use the shared `RadioFooter`, three columns on `md`: emblem tile + **"Anchor Radio 106.9FM"** + "Dauis, Bohol" + "The best Christian music in Bohol — on the air across Bohol and streaming 24/7 worldwide." · **Studio Contact** (Studio Hotline: 0999-962-2239, Frequency: 106.9 FM, Totolan, Dauis, Bohol) · **Station Links** (Listen Live, Program Lineup, Our Story, Song & Prayer Requests). Bottom line with top border: **"© {current year} Anchor Radio 106.9FM. Broadcasting from Dauis, Bohol."** (compute the year in code). Add the optional church credit from `ANCHOR_RADIO_SITE_DESIGN.md` section 8.

---

## 3. Story content (single source: `src/content/story.ts`)

Keep all copy, dates and captions in typed data (hero, milestones, chapters). **Copy the paragraphs below exactly; do not reword, shorten or "improve" them.** They are the church's own words and include historical and memorial facts.

```ts
export const story = {
  hero: { pill: "Our Story · Dauis, Bohol", title: "A Voice of Faith Across Bohol", intro: "…section 2.1 paragraph…" },
  memorial: { label: "In Loving Memory · Pioneer Pastor", name: "Pastor Richard Casicas Famador",
              note: "Called home to be with the Lord · September 26, 2020" },
  milestones: [
    { icon: "Church", label: "Early 1980s", title: "Pioneered in Totolan, Dauis" },
    { icon: "Radio",  label: "2019 Launch", title: "Bohol’s First Christian FM" },
    { icon: "Globe",  label: "Continuing Today", title: "On Air & Online Worldwide" },
  ],
  chapters: [ /* 3 items, text below */ ],
}
```

**Chapter 1 – Answering the Call in Dauis** (label "Early 1980s · Totolan, Dauis")
1. "In the early 1980s, Pastor Richard Famador answered God’s call to establish a local lighthouse for the Gospel in Bohol. Along Hontanosas Road in Totolan, Dauis, he pioneered the work of Bible Baptist Church—built upon the true Founder and Cornerstone, Jesus Christ—nurturing a congregation rooted in biblical truth, community service, and unwavering faith."
2. "Understanding that lasting ministry reaches every generation, Pastor Richard also dedicated himself to Christian education. Under his pastoral leadership, the church established what is now the Landmark Baptist Christian Academy, equipping young minds in Bohol with both academic excellence and strong spiritual values."

**Chapter 2 – Launching Bohol’s First Christian FM Station** (label "2019 · Landmark Radio 106.9 FM")
1. "Never one to stop looking for new ways to share the message of hope, Pastor Richard prayed for a way to reach beyond the four walls of the church. In 2019, the Lord brought that vision to reality with the launch of Landmark Radio 106.9 FM—Bohol’s very first Christian and digital FM radio station."
2. "Broadcasting from Dauis and streaming online, the station was started to bring uplifting music, sound preaching, and encouragement straight into the homes, vehicles, and workplaces of listeners across the province and around the world."

**Chapter 3 – A Legacy That Lives On** (label "Continuing the Mission")
1. "Though Pastor Richard went home to be with the Lord on September 26, 2020, his passion for souls and his commitment to serving Christ continue to guide everything we do. Today, under the pastoral leadership of his son, Pastor James O. Famador, alongside a dedicated team of broadcasters and church members, the mission remains unchanged."
2. "Every song played and every message preached on 106.9 FM is a continuation of the work God began through Pastor Richard—a landmark of faith standing strong for Bohol and beyond."

Render curly quotes and apostrophes (’) and em dashes (—) exactly as written.

---

## 4. Mobile layout (below `lg`)

Uses `MobileHeader` and `BottomTabBar` from `ANCHOR_RADIO_MOBILE_DESIGN.md`. The "Our Story" tile in the Station Directory and the drawer link go here. Page wrapper has bottom padding for the tab bar (`pb-[calc(64px+env(safe-area-inset-bottom))]`).
- Hero: `py-10`, 20px side padding, single column: pill, H1 (32/38), paragraph, **full-width** "Listen Live 106.9 FM" white pill, then outline "Read the Journey". The pioneer portrait figure follows with image height **320px** and the same caption. The milestone strip stacks as 3 rows with dividers.
- Section header stacks (label, H2 30/36, paragraph).
- Each chapter is a single column with 20px padding: badge and label, H3 (26/32), paragraphs, then the figure (image **224px high**, caption). Chapter 2 keeps the image first. Chapter 3 text is one column and the final row stacks with a full-width "Listen Live on 106.9 FM" button.
- Minimum 44px tap targets, body text at least 15px, no horizontal scrolling at 360px.

## 5. Player behavior (free Caster.fm plan)

Every **Listen Live** button on this page (hero and chapter 3) calls `useCasterDock().setOpen(true)`. The Caster bar slides up (above the bottom tab bar on mobile). The visitor presses play inside the bar, because browsers block autoplay. Audio keeps playing across pages, and Minimize hides the bar without stopping it. Never autoplay, never fake a "Now Playing" label, and use only one widget on the site.

---

## 6. Components and files

```
src/app/(radio)/about/page.tsx
src/components/radio/story/
  StoryHero.tsx             # hero text, buttons, memorial portrait
  MilestoneStrip.tsx
  StoryChapters.tsx         # section header + maps over chapters
  StoryChapter.tsx          # variants: "text-left", "image-left", "feature"
  MemorialFigure.tsx
src/components/radio/ RadioHeader.tsx · RadioFooter.tsx · mobile/*   (shared)
src/components/player/ ListenLiveButton.tsx                          (shared)
src/content/story.ts
```

`StoryChapter` takes `variant`, `number`, `label`, `title`, `paragraphs[]`, `image` and `caption` so the three layouts share one component and no markup is duplicated.

## 7. Animation, accessibility, SEO, performance

- **GSAP (Phase 6 rules):** hero text stagger (pill, H1, paragraph, buttons; fade-up 0.6s `power3.out`) and the portrait slides in. Milestone cells and chapters fade up on scroll (`ScrollTrigger`, `once: true`). Chapter 3 background photo has a very slight parallax (max 20px). All inside `gsap.matchMedia()` and disabled for `prefers-reduced-motion`. Animate only `transform` and `opacity`.
- **Accessibility:** one `<h1>`; milestones as an ordered list (`<ol>`); chapters as `<article aria-labelledby>`; meaningful `alt` text on every photo (the reference alts are the starting point); contrast of at least 4.5:1 for light text on the photo overlays (check `light-secondary-container` over the 15–20% opacity photos); visible focus rings; the memorial caption is real text, not baked into the image.
- **SEO:** title "Our Story – A Voice of Faith Across Bohol | Anchor Radio 106.9FM", a matching description and Open Graph image. Add `AboutPage` JSON-LD (name, description, publisher "Anchor Radio 106.9FM"). Do not add structured data about a person. Redirect any old church-history URLs to `/about`.
- **Performance:** hero and portrait with `priority`, the rest lazy loaded, compressed images with explicit `width` and `height` (target under 150 KB each), no layout shift.
- Lighthouse mobile targets: Performance 90+, Accessibility 95+, SEO 100.

## 8. Routes and links

| In the reference | In the project |
|---|---|
| Home (`AnchorRadioEpicDesktop.html`) | `/` |
| `#programs` | `/lineup` |
| `#request` | `/requests` |
| Our Story | `/about` |
| `tel:09999622239` | keep as `tel:` link |

The footer's "Program Lineup" and "Song & Prayer Requests" links point to `/lineup` and `/requests`.

## 9. Assets needed

Place in `/public/images/` and use `next/image`:

| File | Used for | Reference |
|---|---|---|
| `story-hero.jpg` | hero background (broadcast studio, Dauis) | `image_1.png` |
| `pioneer-pastor.jpg` | memorial portrait | `image_2.png` |
| `story-church.jpg` | Bible Baptist Church and Landmark Baptist Christian Academy | `image_3.png` |
| `story-studio.jpg` | radio studio | `image_4.png` |
| `story-congregation.jpg` | chapter 3 background | `image_5.png` |
| `anchor-radio-emblem.png` | header and footer emblem | `image_6.png` |

Until the real photos are supplied, show `light-secondary-container` blocks. **The owner must confirm permission (including from the family) to publish the memorial portrait.**

## 10. Acceptance checklist

- [ ] `/about` matches the reference at 1280px, and stacks cleanly below `lg` with the mobile header and tab bar
- [ ] All story text matches `src/content/story.ts` and the owner's wording exactly (curly quotes and em dashes kept)
- [ ] The memorial caption reads exactly "Called home to be with the Lord · September 26, 2020"
- [ ] "Read the Journey" scrolls to `#story-chapters`, and every Listen Live button opens the Caster bar
- [ ] Chapter 2 shows the image first on mobile and on the left on desktop
- [ ] "Our Story" appears in the desktop nav, the mobile drawer and the footer, highlighted on this page
- [ ] No `[placeholder]` text or empty photo blocks on the live page
- [ ] Only design tokens are used (the `AGENTS.md` Rule 2 searches come back clean), and no green
- [ ] `lint`, `typecheck` and `build` pass, and Lighthouse targets are met

## 11. Open questions for the owner (please confirm before launch)

1. **Station name:** the story text says **"Landmark Radio 106.9 FM"**, while the header, footer and all other pages say **"Anchor Radio 106.9FM"**. Is "Landmark Radio" the original 2019 name and "Anchor Radio" the new name, or the same station called two names? Codex must keep the supplied wording until the owner answers. If the name changed, add one sentence to chapter 2 that explains it.
2. **Studio location:** this page says the station broadcasts from **Dauis, Bohol**, but the earlier radio pages say **Tagbilaran City**. Which is correct? Store it once as `station.city` and use it everywhere.
3. Is the claim **"Bohol’s very first Christian and digital FM radio station"** and the **2019 launch** date accurate and approved for publication?
4. Is the **early 1980s** start of the church and the mention of **Landmark Baptist Christian Academy** correct as written?
5. Does the family approve the memorial portrait and the text about Pastor Richard Casicas Famador?
6. Should the Our Story link stay in the main navigation (as in this reference), or only in the footer and mobile drawer?
