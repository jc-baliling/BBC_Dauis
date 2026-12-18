# Beliefs Page – Final Design Spec (`/beliefs`)

Build the `/beliefs` page exactly like the screen **"Statement of Faith"** on the design canvas. The layout follows the uploaded reference `code_46b96d.html` and uses **our colors** (the same blue and white tokens as the other pages).

**Related files**
- `AGENTS.md`: **examine `globals.css` for the color scheme before styling.** Use tokens only, no hard-coded colors.
- `LANDING_PAGE_DESIGN.md`: shared tokens, buttons, pill header and footer. **Reuse those components.**
- `CODEX_IMPLEMENTATION.md`: stack and phases. This file **replaces** the old `/beliefs` description there (the accordion with `[Belief title]` placeholders).
- Keep the reference at `docs/reference/code_46b96d.html`. Do not copy its Material Symbols font or in-page `#` anchors.

Stack: Next.js (App Router) + TypeScript, Tailwind CSS, shadcn/ui, GSAP, Supabase, Vercel.

---

## 1. Design rules

- Tokens, fonts, radius, shadows and buttons are identical to section 1 of `LANDING_PAGE_DESIGN.md` (navy `#0C3D7A`, primary `#1353D8`, footer `#072B53`, surfaces `#F6F9FE` and `#EEF4FB`, border `#DCE4F0`). Inter for headings and labels, Work Sans for paragraphs. **No green.**
- Page-specific sizes: H1 **56/62** bold, letter-spacing -1.2px (mobile 36/42). Chapter H2 **24/30** semibold. Article title 16/24 semibold. Article number 24/30 Inter 600 in `#1353D8`. Scripture paragraph 18/28 for the two featured articles, 15/24 elsewhere.
- Icons from `lucide-react`: `BookOpen`, `Phone`, `ArrowRight`.
- Nav item **Beliefs** is highlighted `#1353D8` on this page.

---

## 2. Sections (top to bottom)

### 2.1 Hero (navy `#0C3D7A`) – centered
Same floating white pill header as the landing page with **Beliefs** active, then a centered column (max width 896px, 24px gaps, text centered):
1. Badge pill (`#1353D8`, white, with a `BookOpen` icon): **"Our Foundation · Statement of Faith"**
2. H1: **"What We Believe"**
3. Paragraph (18/28, `#D7E3FF`, max 672px): "Our church stands on the verbally inspired and infallible Word of God, from Genesis 1:1 to Revelation 22:21. Below are the nine foundational convictions that guide our faith and mission."
4. **Chapter jump pills** (outlined, 1px `#DCE4F0` border, white text, fully rounded, Inter 600 14px, centered and wrapping): I. The Word of God · II. Jesus Christ · III. Salvation & Baptism · IV. The Church. Each scrolls smoothly to its chapter (`#chapter-scripture`, `#chapter-christ`, `#chapter-salvation`, `#chapter-church`).

### 2.2 Statement of Faith (white) – two-column manuscript
Grid: **4 columns + 8 columns** (`lg:grid-cols-12`, gap 48px), items aligned to the top. Stacks on mobile (the contents box goes first, not sticky).

**Left: sticky contents box** (`lg:sticky lg:top-8`):
- Card `#EEF4FB`, 1px `#DCE4F0` border, 24px radius, 24px padding, 20px gaps.
- Label **"Contents"**, H2 (24px) **"Statement of Faith"**.
- Four link rows (white, 1px border, 14px radius, 12px 16px padding, space between): title in Inter 600 14px and the article range as a small label on the right. The row for the chapter currently in view gets a `#1353D8` left accent or text color (scroll spy with `IntersectionObserver`).
  - I. The Word of God (01)
  - II. Jesus Christ (02–06)
  - III. Salvation & Baptism (07–08)
  - IV. The Local Church (09)
- Divider, then label **"Have a question?"**, text "Speak directly with our pastor or join us this Sunday in Totolan, Dauis.", and a `tel:09984565291` link with a `Phone` icon: **0998-456-5291** (blue, Inter 600).

**Right: chapters** (48px gap). Each chapter has an `id` for the jump links, a label ("Chapter I") in blue 12px uppercase and an H2.

| Chapter | Title | Layout |
|---|---|---|
| I | The Word of God | **Featured card**: white, 1px border, 18px radius, **4px blue left border**, 24px padding, label "Article 01 · The Scriptures", 18/28 text |
| II | The Person & Work of Jesus Christ | **Article list card** with five rows (articles 02–06) |
| III | Salvation & Believer's Baptism | **Article list card** with two rows (articles 07–08) |
| IV | The Local Church | **Featured card** like chapter I, but background `#F6F9FE`, label "Article 09 · Our Mission" |

**Article list rows:** one white card (1px `#DCE4F0` border, 18px radius). Each row has 24px padding, a 1px top divider (none on the first), a 40px-wide blue number on the left (02, 03 …) and on the right an H3 title plus the paragraph in secondary text (`#5A6577`).

### Content (keep in `src/content/beliefs.ts` as typed data, do not hard-code it in JSX)

| No. | Chapter | Title | Text |
|---|---|---|---|
| 01 | I | The Scriptures | We believe the whole Bible from Genesis 1:1 to Revelation 22:21, as the verbally inspired and infallible Word of God. |
| 02 | II | Virgin Birth & Deity | We believe Jesus Christ was born of Mary the Virgin, and is the Son of God, and God the Son. |
| 03 | II | Substitutionary Death | We believe that Christ died for our sins according to the scriptures, the just for the unjust that he might bring us to God. |
| 04 | II | Bodily Resurrection | We believe that He rose from the grave the third day according to the Scriptures. |
| 05 | II | Our Great High Priest | We believe the He, only, is the great High Priest, and we need not the intercession of any man, but that Christ ever liveth to make intercession for us. |
| 06 | II | His Visible Second Coming | We believe that Christ will come again in Person, bodily, visibly, to establish His Kingdom on the earth. |
| 07 | III | The New Birth | We believe that in order to be saved the soul must be born again, "Ye Must Be Born Again". |
| 08 | III | Immersion in Water | We believe that every truly born again soul should declare his faith by the act of baptism (Immersion in water) setting forth the Lord's death, burial and resurrection. |
| 09 | IV | Our Mission | We believe that the church is a body of baptized believers whose only mission is, not to "Reform The World" but to preach and teach the Gospel of salvation to the individual soul. |

Copy the wording exactly from the church's own statement. Do not correct or reword doctrine text (for example, "the He, only" in article 05 is the church's original wording; ask the owner before changing it). Use typographic quotes (“ ”) and apostrophes (’) when rendering.

### 2.3 Invitation band (navy `#0C3D7A`)
Centered column (max 896px, 16px gaps, 64px vertical padding):
- Label (`#D7E3FF`): **"Sundays at 9:00 AM & 10:00 AM · Totolan, Dauis"**
- H2 (white): **"Come and hear God's Word taught each Sunday."**
- Paragraph (`#D7E3FF`, max 576px): "Whether you are exploring the Christian faith or looking for a Bible-believing church home in Bohol, you are warmly welcome."
- Buttons: white **"Visit Us This Sunday →"** (`/visit`) and outline **"Pastor: 0998-456-5291"** (`tel:09984565291`).

### 2.4 Footer (`#072B53`)
Use the shared `LandingFooter` (three columns: logo, address, Call Us, Explore) with the white-tile "B" logo mark as in the design. Explore links: Visit `/visit`, Listen `/listen`, Beliefs `/beliefs`, Contact `/contact`, Bible Way to Heaven `/gospel`, Anchor Radio on Facebook (`https://www.facebook.com/anchorradio1069fm`, new tab, `rel="noopener noreferrer"`). Bottom line "© {current year} Bible Baptist Church, Dauis. All are welcome." (compute the year in code).

### 2.5 Radio player
No player section on this page. The Caster.fm dock from the root layout is still available (hidden until someone taps a Listen Live button elsewhere). Do not add a second player.

---

## 3. Behavior
- **Smooth scroll** to chapters from the jump pills and the contents box, with `scroll-margin-top` so the heading is not hidden by the header.
- **Scroll spy:** highlight the contents row for the chapter in view (`IntersectionObserver`). It must also work with the keyboard and be announced with `aria-current="true"`.
- The contents box is sticky only at `lg` and up.
- Hash links (`/beliefs#chapter-christ`) must open at the correct chapter.

## 4. Components and files
```
src/app/(site)/beliefs/page.tsx
src/components/beliefs/
  BeliefsHero.tsx          # centered hero + chapter jump pills
  ChapterIndex.tsx         # sticky contents box + scroll spy (client component)
  ChapterSection.tsx       # label + H2 + children
  FeaturedArticle.tsx      # chapters I and IV
  ArticleList.tsx          # chapters II and III
  InvitationBand.tsx
src/components/landing/ PillHeader.tsx · LandingFooter.tsx   (reuse)
src/content/beliefs.ts     # the data table in section 2.2
```

## 5. Animations (GSAP, as in Phase 6)
Hero content: stagger fade-up (0.6s, `power3.out`). Chapters and article rows fade up on scroll (`ScrollTrigger`, `once: true`, stagger 0.08). Contents-box highlight changes use a CSS transition only. Wrap everything in `gsap.matchMedia()` and disable it for `prefers-reduced-motion`.

## 6. Accessibility and SEO
- One `<h1>`; chapters are `<section aria-labelledby>`; articles are in an ordered or clearly numbered list.
- Contrast at least 4.5:1 (check `#D7E3FF` and `#5A6577` text). Visible focus rings on every link.
- Metadata: title "What We Believe – Statement of Faith | Bible Baptist Church Dauis" with a matching description. Add `FAQPage` or `WebPage` JSON-LD only if it reflects the visible content exactly.
- Redirect the old path `/index.php/statement-of-faith` to `/beliefs`.

## 7. Acceptance checklist
- [ ] `/beliefs` matches the "Statement of Faith" design screen at 1280px and stacks cleanly on mobile
- [ ] All nine articles appear with the exact wording from `src/content/beliefs.ts`
- [ ] Jump pills and contents links scroll to the right chapters, and scroll spy highlights the current one
- [ ] The contents box sticks on desktop only
- [ ] Phone links use `tel:`, and Visit goes to `/visit`
- [ ] Only design tokens are used (the `AGENTS.md` Rule 2 searches come back clean)
- [ ] `lint`, `typecheck` and `build` pass, and Lighthouse mobile Performance 90+, Accessibility 95+

## 8. Open questions for the owner
1. The band says "Sundays at 9:00 AM & 10:00 AM", but the church's service times list 9:00 AM as Sunday School and 10:00 AM as Divine Worship. Keep this wording or change it?
2. Is the wording of all nine articles final, including article 05 ("the He, only")?
3. Is there a printable or full Statement of Faith document to link or offer as a PDF?
