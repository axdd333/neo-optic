# OPTIC — DESIGN TOKENS & MOTION IMPLEMENTATION SPEC

**Document:** `OPTIC_TOKENS_AND_MOTION.md`
**Version:** 1.0 · **Date:** 2 December 2026
**Status:** Implementation companion to `DESIGN.md` v1.0 and the Phase-1 PRD v2.0
**Scope:** (1) the complete `globals.css` token file — CSS variables, Tailwind v4 theme tokens, font setup, motion curves; (2) the complete `motion` (Framer Motion) system — layout transitions, lens-switcher tabs, drawer springs, scroll-linked reveals (`useScroll` + `useTransform`); (3) how both are applied, page by page, across all Phase-1 routes.
**Audience:** designers and engineers building `opticv1` Phase-1. Follow this document top to bottom; every later section assumes the earlier ones.

---

## Table of contents

0. Document control and how to use this spec
1. Decisions log — where the moodboard, PRD and DESIGN.md disagree, and what we do
2. Moodboard decoding — every region mapped to tokens and components
3. Stack, install and file structure
4. Font setup
5. `globals.css` — the complete token file
6. Token cheat sheet — Tailwind utilities you will actually write
7. Motion system — tokens, springs, provider, variants, reduced-motion matrix
8. Motion components — complete code (tabs, layout transitions, drawer, split, loader, scramble, counters)
9. Scroll-linked motion — Lenis, nav, hero sequence, masked headlines, stage rail, privacy diagram
10. Component primitives — variants and states
11. Page-by-page blueprint (all 10 routes + shells)
12. System copy and state matrix
13. Accessibility, performance and privacy rules for motion and tokens
14. QA checklist, acceptance criteria and build order
15. Appendix — final file tree, dependencies, data-attribute glossary

---

# 0. Document control and how to use this spec

## 0.1 Source hierarchy

When two sources disagree, resolve in this order:

| Priority | Source | Governs |
|---|---|---|
| 1 | `DESIGN.md` v1.0 | Visual language, color roles, typography, motion philosophy, component behavior, accessibility, privacy wording, non-goals |
| 2 | PRD v2.0 | Product scope, routes, flows, states, lens names, pricing structure, compliance requirements, factual claims about architecture |
| 3 | Moodboard (`Optic_Privacy_Audit_Moodboard.png`) | Composition, proportions, component look, art direction, the *feel* of the final product |
| 4 | This document | How to implement 1–3. It adds values only where the sources are silent, and labels every addition |

Rule: **this document never changes a value defined in DESIGN.md §2.1 (palette), §7.2 (motion tokens) or §14 (CSS starter).** It extends them. Additions are labeled **[ADDED]**.

## 0.2 What "done" means for any page or component

A page is done when it (a) uses only tokens from §5, (b) uses only motion from §7–§9, (c) passes the checklist in §14, and (d) every async element has all five states designed (empty, loading, success, error, cancelled/offline) per DESIGN.md §10.10.

## 0.3 Writing conventions in this document

- `code` = literal identifiers, class names, file paths.
- **[ADDED]** = value or behavior not present in DESIGN.md or the PRD.
- **[DECISION]** = a resolved conflict (see §1).
- Time is in milliseconds in CSS and seconds in `motion` code (the library's unit). §7.2 keeps them in sync with an automated test.

---

# 1. Decisions log

These are conflicts or gaps found when reading the three sources together. Each is resolved once, here, so nobody re-litigates them in a pull request.

| # | Conflict / gap | Source A | Source B | **[DECISION]** |
|---|---|---|---|---|
| D1 | Privacy claim on hero | Moodboard: "100% LOCAL · NO DATA LEAVES YOUR DEVICE" | DESIGN.md §8.1/§13.2: never claim nothing leaves the device, because redacted snippets are sent for inference | Use: **"Your raw archive stays on this device. Only the redacted snippets you approve are sent for analysis."** Short form in the hero strip: `RAW ARCHIVE STAYS LOCAL` / `YOU APPROVE WHAT IS SENT`. |
| D2 | "Zero-Knowledge Verified — No personal data was transmitted" card | Moodboard UI components | DESIGN.md §13.3 / PRD §6 (redacted snippets are sent in Stage 3) | The card is **state-driven**, never static. It renders only while `bytesSent === 0` with the copy **"Processed locally · No data has been sent yet."** After approval it becomes **"Redacted payload sent · 42.8 KB"** (neutral, not sage-verified). "Zero-knowledge" is used only on `/trust` as a defined architecture term, never as a UI badge. |
| D3 | Hero eyebrow | Moodboard: `[ ZERO-KNOWLEDGE PRIVACY ]` | Same accuracy concern | `[ PERSONAL INFERENCE INTELLIGENCE ]` — it is the PRD's category name and is true. |
| D4 | Hero subline wording | Moodboard: "…control what leaks from your digital presence" | DESIGN.md §8.2/§8.5: no fear-driven copy | "Inspect, understand and control what your digital presence reveals." |
| D5 | Hero headline | Moodboard: "See what others miss." | PRD: "The world is already shadow-scoring you…" | H1 = moodboard headline. The PRD line becomes the lead sentence of the Intention-vs-Inference section (§11.1, Section 4). |
| D6 | Primary button color | Moodboard hero: alabaster-filled button | DESIGN.md §10.2: primary = Sage fill, dark text | `primary` = Sage fill / Obsidian text everywhere. **One exception:** `primary-inverse` (Alabaster fill / Obsidian text) is allowed **only on the landing hero**, because the H1 already carries the sage accent and a second sage object would compete. Never elsewhere. |
| D7 | Nav structure | Moodboard: dropdown menus (Product / Solutions / Resources) | PRD §5: flat link list | Flat links, no mega-menus (no Phase-1 content to fill them). Links: How it works · Context lenses · Free tools · Privacy proof · For organizations · Pricing · **Run free check**. |
| D8 | "Launch App" CTA | Moodboard | PRD: "Run Free Check" | **"Run free check"** — verb + what happens, per DESIGN.md §10.2. |
| D9 | "Search audit logs ⌘K" component | Moodboard UI components | Not in PRD scope; DESIGN.md §17 forbids unapproved features | **Do not build.** Audit logs and command palette are not Phase-1. The `⌘ K` key-cap style may be reused for nothing in Phase-1. |
| D10 | Telemetry percentages (68% / 42% / 17%) | Moodboard motion preview | DESIGN.md §7.4: never invent progress | Telemetry shows **real counts** from the worker (`FILES_PARSED: 1,284`). A percentage appears only when the worker knows a real denominator. |
| D11 | "Glassmorphic" visual system | PRD §5 intro | DESIGN.md §5.1: opaque default, glass only in a few places | DESIGN.md wins. Glass is allowed on: sticky nav (after scroll), drawer header, modal header. Nowhere else. |
| D12 | Lens labels | PRD: long names; DESIGN.md: Career/Founder/Visa/Shadow | — | UI short label + long name in descriptions: **Career** (Recruiter & Career) · **Founder** (Founder & Credibility) · **Visa** (Visa & Global Mobility) · **Shadow** (Digital Shadow). |
| D13 | Composite score | PRD mentions "Shadow-Score Mirror" | DESIGN.md §9.6/§10.9: no unexplained composite scores | Render the **four sub-scores** only, each with "what this measures / what it does not". No single headline number. If a missing score has no real data: **"Not enough evidence."** |
| D14 | Pricing on landing | PRD Section 5 includes pricing | DESIGN.md §9.1 sequence omits it | Include it, on a Stone light surface, honoring India CCPA Rule 4 (30-day lowest prior price when discounted; no countdowns). |
| D15 | Font loading | DESIGN.md §14 uses a Google Fonts `@import` | Brand = privacy-first | Self-host through `next/font` (same families, same weights). No third-party font request at runtime. |
| D16 | Library naming | "Framer Motion" | The package was renamed `motion` | Install `motion`, import from `motion/react`. If the repo already has `framer-motion`, `import … from "framer-motion"` is API-identical for everything in this doc. |
| D17 | Moodboard hero imagery is a human eye | DESIGN.md §5.2: no people-staring-at-laptops stock clichés; macro optical details are preferred | — | A macro eye crop is allowed **only** as an abstract, desaturated, cropped detail with no identifiable face, license-cleared, with `alt=""` (decorative). Slit-light architecture / reeded-glass imagery is the safe default; the eye is the art-directed hero accent. |
| D18 | Decorative motion vs. functional motion | DESIGN.md §15 wants decoration paused under worker load | Aperture loader must stay alive during that load | Two classes: **decorative** (hero dots, parallax, slit sweeps) is paused/disabled when `data-worker-busy="true"`; **functional** (aperture loader, progress, milestones) is never paused. |

---

# 2. Moodboard decoding

The moodboard is read region by region. For each, the table states what is shown, the token/class that reproduces it, and the implementation note.

## 2.1 Brand lockup (top-left)

- **Shown:** circular dot-matrix iris (sage-lit dots on a dark field) + "Optic" wordmark (Aeonik, ~tight tracking) + tagline `SEE WHAT OTHERS MISS.` in letter-spaced mono.
- **Tokens:** `font-display` for the wordmark; `optic-metadata` for the tagline (IBM Plex Mono, 11–12px, `0.08em` tracking, uppercase); iris from `buildIris()` (§8.7).
- **Note:** the mark must match the supplied logo geometry (DESIGN.md §4.5). The generated iris in §8.7 is for *loaders and decorative fields*; the **brand mark itself is the supplied SVG** — never regenerate it.

## 2.2 Color palette panel

Names and hex values match DESIGN.md §2.1 exactly: Obsidian `#0E0E0F`, Graphite `#2A2A2E`, Alabaster `#F7F6F2`, Stone `#E7E6E1`, Sage `#6F8F7F`, Amber `#C89B54`, Crimson `#B85450`. Implemented as `--optic-*` raw tokens (§5.2).

## 2.3 Typography panel

Aeonik Pro (headlines) · Inter (UI & body) · IBM Plex Mono (telemetry). Implemented in §4 and §5.3.

## 2.4 Hero card (center, the largest region)

| Element in moodboard | Spec |
|---|---|
| Nav bar: mark + wordmark left, links center, sage-tinted button right | Height 64px; hairline bottom (`optic-hairline-b`); links `text-body-sm text-fg-secondary`; CTA = `Button variant="primary" size="sm"` ("Run free check") |
| Eyebrow in green brackets | `optic-metadata text-optic-sage` — `[ PERSONAL INFERENCE INTELLIGENCE ]` (D3) |
| H1 two lines, "miss." in sage | `text-display-xl font-display`; lines `See what` / `others miss.`; the final word uses `text-optic-sage`. This accent treatment is pinned by the moodboard and is the only headline accent on the site. |
| Subtext, two lines, light gray | `text-body-lg text-fg-secondary max-w-[34ch]` |
| Two buttons: filled + outline | `Button variant="primary-inverse"` (D6) + `Button variant="secondary"` |
| Micro-line with sage dot | A status row: sage dot + `optic-metadata` text (D1 wording) |
| Right: chiaroscuro macro image under vertical reeded glass, slit of light, crosshair `+` marks, dot matrix | Layered: image → `optic-reeded` overlay → `optic-slit` → sparse `optic-dots` field → 2–3 `optic-crosshair` markers (aria-hidden). See §9.3 for the load sequence and parallax |
| Three feature columns separated by vertical hairlines with small crosshairs at the top of each divider | 3-col grid, `optic-hairline-t`, dividers = 1px `border-subtle`, crosshair at divider top. Icons are thin-stroke (1.5), neutral color, never sage |

## 2.5 UI Components panel (right column)

| Moodboard component | Phase-1 use | Spec |
|---|---|---|
| Search field with `⌘ K` | **Not built (D9)** | — |
| **Audit Status** card: icon, "Scan Complete", elapsed time, sage progress bar | Deep-scan status panel | `Card` + `Progress`; elapsed time in `font-mono tabular-nums`; bar fill is a `scaleX` bound to **real** progress (§8.8) |
| Bracket checklist `[ 01 / LENS SELECTION ] ✓` | Stepper readout / scan stages | `optic-metadata`; check icon appears only when the underlying operation confirms completion |
| **Verified** card: circle-check + title + body | State-driven privacy confirmation | D2 |
| Buttons: Primary (sage outline + ring icon), Secondary (graphite), Danger (crimson text/border) | Button system | §10.1. Note: moodboard shows Primary as an *outlined* sage chip in this showcase panel; production primary is a *filled* sage button (DESIGN.md §10.2). The outlined look is the **loading/active** variant of Primary (ring icon = in progress). |
| **Motion previews**: iris + telemetry rows with dotted leaders | Deep-scan telemetry | §8.7 + §8.8; dotted leader = `border-b border-dotted border-hairline-strong` flex filler |

## 2.6 Bottom row

| Panel | Spec |
|---|---|
| **Visual language** — three chiaroscuro architecture photos (slits, diagonal light, vertical bars) | Art-direction reference for all imagery. Asset spec in §11.1 (Section 2) |
| **Intention vs Inference** — split panel, ↔ handle at center, left "Your Intent: Looking for a developer job in India.", right mono tokens `[JOB_SEEKER] [INDIA] [CAREER_CHANGE]` | The signature interaction, §8.6. This exact example is the default Career panel |
| **Design details** — list: 1px hairline grids · dot-matrix motifs · refractive surfaces · chiaroscuro imagery · smooth motion (Lenis + Motion) | Maps 1:1 to utilities `optic-grid`, `optic-dots`, `optic-glass`, imagery rules, and §9 |
| Cropped dot arc (bottom-right) | Large decorative iris arc, `optic-dots` family, `data-decorative`, clipped by section overflow |

---

# 3. Stack, install and file structure

## 3.1 Stack (from DESIGN.md §7.7 and the PRD)

| Concern | Choice | Note |
|---|---|---|
| Framework | Next.js App Router, React 19 | `inert` as boolean prop (§8.5) needs React 19; on React 18 pass the string `""`/`undefined` |
| Styling | Tailwind CSS v4 (CSS-first config, no `tailwind.config.js`) | All tokens live in `app/globals.css` |
| Animation | `motion` — import from `motion/react` | `LazyMotion` + `domMax` (layout and drag require `domMax`) |
| Smooth scroll | `lenis` | **Marketing route group only** |
| Dialog primitives | `@radix-ui/react-dialog`, `@radix-ui/react-alert-dialog` | Focus trap, Escape, scroll lock, focus restoration |
| Icons | `lucide-react` at `strokeWidth={1.5}` through one local `Icon` wrapper | Never mix filled icons |
| Class utilities | `clsx` + `tailwind-merge` → `cn()` | |

Pin exact versions at install time; the APIs in this document target `motion` 11+/12, `lenis` 1.1+ (`lenis/react`), Tailwind 4.x, Next 15+. Re-verify import paths against the installed versions before the first commit.

```bash
npm i motion lenis @radix-ui/react-dialog @radix-ui/react-alert-dialog lucide-react clsx tailwind-merge
npm i -D tailwindcss @tailwindcss/postcss postcss
```

```js
// postcss.config.mjs
export default { plugins: { "@tailwindcss/postcss": {} } };
```

## 3.2 Where things live

```
app/
  globals.css                     ← §5 (the only token source)
  layout.tsx                      ← fonts (§4), <MotionProvider>, <html data-worker-busy="false">
  template.tsx                    ← route-enter fade (§9.9)
  (marketing)/layout.tsx          ← <SmoothScroll> + MarketingNav + Footer   (Lenis lives ONLY here)
  (marketing)/page.tsx            ← /
  (marketing)/partners/page.tsx
  (marketing)/trust/page.tsx
  (marketing)/tools/…             ← /tools/ai-recruiter-mirror, consistency-checker, ds160-checker
  (app)/layout.tsx                ← AuditShell (native scroll)
  (app)/start/page.tsx
  (app)/audit/instant/page.tsx
  (app)/audit/export-guide/page.tsx
  (app)/audit/deep-scan/page.tsx
  (app)/report/[scanId]/page.tsx
  (app)/checkout/page.tsx
  (legal)/legal/{ccpa-certificate,privacy,terms}/page.tsx
components/
  ui/            button, card, badge, input, field, progress, stepper, disclosure, icon
  motion/        MotionProvider, AnimatedHeight, LensTabs, LensCards, EvidenceList,
                 PayloadDrawer, IntentionInferenceSplit, ApertureLoader, ScanMilestones,
                 ScrambleRedact, AnimatedNumber, MaskedHeadline, StageRail, PrivacyDiagram
  marketing/     MarketingNav, SmoothScroll, HeroSequence, HeroParallax, …
  audit/ report/ checkout/ …
lib/
  cn.ts
  motion/        tokens.ts, variants.ts, hooks.ts, features.ts, worker-activity.ts, tokens.sync.test.ts
public/fonts/aeonik/             ← licensed .woff2 files
```

---

# 4. Font setup

## 4.1 Roles (unchanged from DESIGN.md §3.1)

| Family | CSS variable | Tailwind utility | Use |
|---|---|---|---|
| Aeonik Pro | `--font-display` | `font-display` | Hero, section headlines, report titles, wordmark |
| Inter | `--font-sans` | `font-sans` (default on `body`) | Navigation, forms, body, evidence explanations, controls |
| IBM Plex Mono | `--font-mono` | `font-mono` | Telemetry, step labels, IDs, timestamps, payload keys, tokens |

## 4.2 Loading (`app/layout.tsx`)

`next/font` variables are named `--next-font-*` on purpose so they never collide with the Tailwind theme variables `--font-display / --font-sans / --font-mono` defined in §5.

```tsx
// app/layout.tsx
import "./globals.css";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionProvider";

// Licensed files only. If Aeonik is unavailable, ship Arial via the fallback stack in globals.css —
// do NOT substitute a decorative display face (DESIGN.md §3.1).
const aeonik = localFont({
  src: [
    { path: "../public/fonts/aeonik/AeonikPro-Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/aeonik/AeonikPro-Medium.woff2",  weight: "500", style: "normal" },
  ],
  variable: "--next-font-aeonik",
  display: "swap",
  adjustFontFallback: "Arial", // metric-matched fallback → near-zero layout shift
  preload: true,
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--next-font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--next-font-plex-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${aeonik.variable} ${inter.variable} ${plexMono.variable}`}
      data-worker-busy="false"
      suppressHydrationWarning
    >
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
```

## 4.3 Font rules

- Preload Aeonik only (it is above the fold). Inter and Plex Mono load normally.
- Aeonik weights: 400 and 500 only. No bold display text.
- Display tracking is `-0.03em` (baked into the type tokens in §5.3), line-height ≤ 1.05 at `display-xl`.
- Telemetry numbers always use `tabular-nums` so values do not jitter while counting.
- The hero headline animation waits for `document.fonts.ready` (§9.3) so lines never reflow after the mask reveal.

---
