# OPTIC --- DESIGN SYSTEM & PRODUCT EXPERIENCE

**Document:** `DESIGN.md`\
**Version:** 1.0\
**Status:** Phase-1 design source of truth\
**Product direction:** Clinical Optical Noir --- Technical Editorial +
Optical Precision\
**Aligned architecture:** Optic Phase-1 System Architecture, Tech Stack,
Database Schema & Scaling Blueprint

------------------------------------------------------------------------

## 0. Purpose and authority

This document defines the visual language, interaction principles,
page-level experience, component behavior, responsive rules,
accessibility requirements, and motion system for Optic Phase-1.

It is intended to be used directly by product designers and engineers
implementing `opticv1`. Treat it as the design source of truth for new
work. Existing implementation details may be refactored where needed to
meet this system, but do not change Phase-1 product scope or backend
architecture merely to satisfy a visual preference.

### Product context

Optic is a personal inference-intelligence product. It helps a person
understand how their public digital footprint may be interpreted by
different systems and audiences. Phase-1 supports four context lenses:

-   **Career** --- how a professional or recruiter-facing context may
    interpret public signals.
-   **Founder** --- how a founder, operator, or business-facing context
    may interpret public signals.
-   **Visa** --- how public information may be interpreted in an
    immigration or application-review context.
-   **Shadow** --- a broader cross-context view of patterns and
    inconsistencies.

The experience progresses from a low-friction instant check to a guided
export workflow and an optional deeper local archive scan. Users should
understand what is checked, what remains on their device, what---if
anything---is sent for inference, and what the resulting evidence does
and does not mean.

Optic is not a generic AI chatbot, a social-media management tool, a
reputation-scoring game, or a legal/immigration outcome predictor. The
interface must never imply guaranteed hiring, visa approval, legal
conclusions, or certainty about what a specific reviewer will decide.

### Core architecture constraints that shape the UX

The product follows a **heavy browser, thin stateless cloud** model:

1.  Archive selection, decompression, parsing, filtering,
    private-message exclusion, and PII redaction happen locally in the
    browser using a Web Worker.
2.  Raw archives, raw private messages, and unredacted social content
    must not be uploaded to Optic servers.
3.  Only bounded, redacted snippets required for inference may leave the
    browser, after the user can inspect the exact outbound payload.
4.  Local session/report persistence uses IndexedDB and must be clearly
    presented as local, user-controlled storage.
5.  The user can explicitly wipe local data.
6.  PDF dossier generation happens client-side.
7.  The cloud stores only minimal operational, account, entitlement,
    payment, reminder, and non-content audit metadata.
8.  Deep analysis is streamed to the interface; the UI must communicate
    progress without pretending that a scan has completed before the
    server confirms it.

These are product trust requirements, not optional decorative messaging.

------------------------------------------------------------------------

# 1. Brand foundation

## 1.1 Brand idea

**Optical Precision.**

Optic should feel like a carefully calibrated instrument for examining
digital signals: quiet, exact, observant, and transparent about its
limits.

The visual metaphor is an optical instrument rather than a futuristic AI
machine. The product reveals layers, separates signal from noise,
exposes evidence, and lets the user inspect the boundary between local
data and remote inference.

### Brand attributes

-   **Precise:** structured layouts, consistent spacing, explicit
    labels, measurable progress.
-   **Calm:** restrained color, controlled motion, no urgency theatre.
-   **Trustworthy:** visible privacy boundaries, clear explanations,
    inspectable evidence.
-   **Editorial:** strong typography, deliberate negative space,
    confident contrast.
-   **Technical:** dot matrices, telemetry, modular symbols, monospace
    metadata.
-   **Human:** clear language, accessible controls, no intimidation or
    unnecessary jargon.

### What Optic should not look or feel like

-   Generic AI SaaS with purple/blue neon gradients.
-   Heavy frosted-glass cards layered over blurred backgrounds.
-   A crypto dashboard or speculative trading terminal.
-   A surveillance product, hacker console, or threat-monitoring war
    room.
-   A gamified social score with arbitrary badges, streaks, or alarm
    colors.
-   A legal-services website promising outcomes.
-   A stock-photo-heavy corporate landing page.

## 1.2 Visual reference interpretation

Use the references as pattern inspiration, not as templates to copy:

  -----------------------------------------------------------------------
  Reference               Borrow                  Avoid
  ----------------------- ----------------------- -----------------------
  zkPass / Studio Freight Experimental computer   Copying exact layouts,
                          aesthetic, modular      graphics, or
                          technical symbols,      proprietary identity
                          dot-grid structure,     
                          editorial pacing        

  Linear                  Dark surface hierarchy, Turning every screen
                          fine borders,           into a dense issue
                          restrained interaction  tracker
                          feedback, keyboard      
                          precision               

  Nothing / Teenage       Dot-matrix language,    Overusing novelty
  Engineering             hardware-like labels,   typography or
                          tactile technical       decorative data
                          details                 

  Palantir / Anduril      Institutional clarity,  Militaristic tone or
                          dark/light editorial    intimidating dashboard
                          contrast, disciplined   density
                          information hierarchy   

  Raycast / Vercel Geist  Crisp command surfaces, Excessive
                          compact metadata, clear black-on-black panels
                          code/payload            without hierarchy
                          presentation            

  Resend / Daylight       Subtle border           Heavy animated glow
                          illumination and        effects or constant
                          polished interaction    cursor-following
                          details                 spectacle
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 2. Color system

## 2.1 Core palette

The palette is intentionally narrow. The sage accent is a signal color,
not a general-purpose decoration.

  -----------------------------------------------------------------------
  Token                   Hex / value             Role
  ----------------------- ----------------------- -----------------------
  `--optic-obsidian`      `#0E0E0F`               Primary dark canvas,
                                                  app shell, hero

  `--optic-graphite`      `#2A2A2E`               Elevated dark surfaces,
                                                  control backgrounds,
                                                  structural contrast

  `--optic-alabaster`     `#F7F6F2`               Editorial light
                                                  sections, primary light
                                                  surface, report print
                                                  surface

  `--optic-stone`         `#E7E6E1`               Secondary light
                                                  surface, dividers and
                                                  light-mode structure

  `--optic-sage`          `#6F8F7F`               Primary brand signal,
                                                  active lens,
                                                  verified/safe state,
                                                  data visualization

  `--optic-amber`         `#C89B54`               Genuine caution/risk
                                                  state only

  `--optic-crimson`       `#B85450`               Genuine high-risk/error
                                                  state only
  -----------------------------------------------------------------------

### Supporting semantic colors

Use neutral derivatives and opacity rather than inventing additional
saturated brand colors.

  --------------------------------------------------------------------------------
  Semantic token            Suggested value               Use
  ------------------------- ----------------------------- ------------------------
  `--background`            `#0E0E0F`                     Dark application
                                                          background

  `--surface-1`             `#151517`                     Primary dark card
                                                          surface

  `--surface-2`             `#1C1C1F`                     Elevated card / popover

  `--surface-3`             `#242428`                     Hover / selected neutral
                                                          surface

  `--border-subtle`         `rgba(231, 230, 225, 0.08)`   Standard dark hairline

  `--border-strong`         `rgba(231, 230, 225, 0.16)`   Focused or emphasized
                                                          separation

  `--text-primary`          `#F7F6F2`                     Primary text on dark

  `--text-secondary`        `rgba(247, 246, 242, 0.72)`   Supporting text on dark

  `--text-muted`            `rgba(247, 246, 242, 0.48)`   Metadata and
                                                          low-emphasis text

  `--text-on-light`         `#171719`                     Primary text on light

  `--text-on-light-muted`   `#62625F`                     Supporting text on light

  `--success`               `#6F8F7F`                     Confirmed
                                                          safe/verified/complete
                                                          states

  `--warning`               `#C89B54`                     Evidence requiring
                                                          attention

  `--danger`                `#B85450`                     Confirmed risk or
                                                          destructive action

  `--focus-ring`            `#A6C0B1`                     Visible keyboard focus;
                                                          ensure contrast
  --------------------------------------------------------------------------------

## 2.2 Color usage rules

1.  Dark mode is the primary product environment. Use Obsidian as the
    main app canvas.
2.  Graphite is for hierarchy, not as a substitute for every card
    background. Use subtle tonal shifts to separate layers.
3.  Sage indicates a meaningful active, verified, or completed state. Do
    not paint every button, icon, chart, and border sage.
4.  Amber and crimson are reserved for genuine report findings,
    warnings, destructive actions, and errors. Never use them for
    marketing urgency or decorative accents.
5.  Alabaster and Stone create editorial contrast on marketing pages and
    printable reports. Do not use large white panels inside every
    dashboard view.
6.  Avoid neon, saturated purple, electric blue, rainbow gradients, and
    glowing outlines.
7.  Never communicate risk, completion, or selection through color
    alone. Pair color with text, iconography, and/or shape.
8.  Keep body text contrast accessible. Muted metadata must remain
    readable and must not be used for essential instructions.

## 2.3 Dark and light surface architecture

**Dark product surfaces** - Main shell: Obsidian. - Main content:
Obsidian or a subtle surface-1 shift. - Cards: surface-1 / surface-2. -
Borders: subtle hairlines. - Active state: restrained sage indicator,
not a full neon fill.

**Editorial light surfaces** - Main section: Alabaster. - Alternating
section: Stone. - Text: near-black. - Metadata: muted charcoal. -
Accent: Sage in small, intentional amounts. - Use light sections for
comparison narratives, process explanation, trust education, and
report/PDF previews.

Do not force a global light/dark toggle into Phase-1 unless the product
requirements explicitly call for it. The dual-surface architecture is a
designed editorial rhythm, not a requirement that every app screen
support two themes.

------------------------------------------------------------------------

# 3. Typography

## 3.1 Font roles

  -----------------------------------------------------------------------
  Font                    Role                    Usage
  ----------------------- ----------------------- -----------------------
  **Aeonik Pro**          Display / editorial     Landing-page hero,
                          headline                section headlines,
                                                  major report titles

  **Inter**               Interface / body        Navigation, form
                                                  labels, descriptions,
                                                  evidence explanations,
                                                  controls

  **IBM Plex Mono**       Technical metadata      Telemetry, step labels,
                                                  IDs, timestamps,
                                                  payload keys, status
                                                  readouts
  -----------------------------------------------------------------------

Use licensed, properly hosted font files where applicable. If Aeonik Pro
is not available in the project, use a close neutral grotesk fallback
such as `Arial` or a licensed geometric sans; do not silently substitute
a decorative display font. Preserve the role and proportions.

## 3.2 Type scale

Use a responsive scale rather than fixed oversized text on every
viewport.

  Token            Desktop target   Mobile target Role
  -------------- ---------------- --------------- --------------------------
  `display-xl`           72--88px        44--54px Landing hero
  `display-lg`           56--64px        38--44px Major editorial sections
  `heading-1`            40--48px        32--36px Page title
  `heading-2`            30--36px        26--30px Section title
  `heading-3`            22--24px        20--22px Card / subsection title
  `heading-4`            18--20px            18px Compact panel title
  `body-lg`              17--18px        16--17px Lead copy
  `body`                 15--16px        15--16px Main UI copy
  `body-sm`              13--14px        13--14px Secondary descriptions
  `label`                12--13px            12px Form labels
  `meta`                 11--12px        11--12px IBM Plex Mono metadata

## 3.3 Typography rules

-   Display headlines: Aeonik Pro, weight 400--500, tracking around
    `-0.03em`, tight but readable line-height.
-   Body: Inter, 400--500, line-height 1.5--1.65.
-   UI labels: Inter 500--600; do not use all-caps for every label.
-   Technical metadata: IBM Plex Mono, 11--12px, uppercase where
    appropriate, tracking `0.06em–0.12em`.
-   Use monospace for machine-oriented values, not paragraphs of
    user-facing explanation.
-   Avoid ultra-light body text on dark surfaces.
-   Avoid long all-caps headings. Use uppercase primarily for compact
    system labels.

Examples: - `[ 01 / LENS SELECTION ]` - `LOCAL_WORKER: ACTIVE` -
`PII_REDACTED: 14 TOKENS` - `PAYLOAD_SIZE: 42.8 KB` -
`SCAN_STAGE: 03 / DEEP ANALYSIS`

------------------------------------------------------------------------

# 4. Layout, grid, spacing, and shape

## 4.1 Layout principles

Optic should feel engineered and composed, not boxed-in. Use generous
editorial spacing on marketing pages and compact, highly structured
layouts inside audit workflows.

-   Marketing content max width: approximately 1200--1360px.
-   Reading width: 620--760px.
-   Audit workspace: approximately 1280--1440px, with a clear primary
    work column and optional inspector/sidebar.
-   Report content: wide enough for evidence comparison, but constrain
    explanatory text to readable line lengths.
-   Use a 12-column desktop grid where helpful; collapse to 6/4/2
    columns at smaller breakpoints.
-   Keep a consistent left edge across page title, section copy, and
    content blocks.

## 4.2 Spacing scale

Use a 4px base unit.

`4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 120, 144`

Recommended: - Compact control gap: 8px. - Form field gap: 16--20px. -
Card internal padding: 20--28px. - Section spacing: 72--112px desktop,
48--72px mobile. - Hero spacing: generous, but keep the primary CTA and
first proof point above the fold on common laptop screens.

## 4.3 Radius and borders

-   Small controls: 6--8px radius.
-   Standard cards: 10--14px radius.
-   Large feature panels: 14--18px radius.
-   Pills: fully rounded only for compact status tags or segmented
    chips.
-   Prefer 1px structural borders over heavy shadows.
-   Avoid excessive rounded corners. Optic should feel precise, not
    toy-like.

## 4.4 Structural hairline grid

The signature structural border is:

``` css
border: 1px solid rgba(231, 230, 225, 0.08);
```

Use it for: - Card boundaries. - Table separators. - Navigation
dividers. - Section grid lines. - Technical panels and drawers.

Crosshair markers (`+`) may appear at selected grid intersections in
hero backgrounds, feature diagrams, and large editorial panels. They
must be sparse, aligned, and decorative only. Hide them from assistive
technology.

Do not add crosshair markers to every card or form field.

## 4.5 Dot-matrix language

The Optic circular dot-matrix iris is a brand motif. Reuse it
consistently in: - Brand mark and loading states. - Scan progress and
stage indicators. - Empty states where a technical visual is useful. -
Subtle hero/background fields. - Small section markers and diagrams.

Rules: - Dots should be crisp and evenly spaced. - Use low-contrast
neutral dots at rest. - Illuminate selected dots in Sage during active
scanning or verified states. - Avoid random particle fields, starbursts,
and generic AI sparkles. - The dot matrix must never obscure text or
reduce contrast. - Keep the mark geometrically consistent with the
supplied Optic logo. Do not redraw it as a generic iris, sparkle,
target, or AI symbol.

------------------------------------------------------------------------

# 5. Surface treatments and imagery

## 5.1 Optical Precision, not generic glassmorphism

The default surface is opaque and tactile. Translucency is a special
treatment reserved for a small number of floating or layered elements.

**Approved refractive surface treatment** - Background:
`rgba(14, 14, 15, 0.72)`. - Backdrop blur: approximately `12px`. - A
sharp 1px top-edge highlight. - Fine film-grain/noise at very low
opacity (around 2%). - Clear border and sufficient contrast behind text.

Use only for: - Sticky marketing navigation when layered over imagery. -
Inspect Outbound Payload drawer. - Modal overlays or floating contextual
panels. - Small overlays that genuinely need background separation.

Do not use: - Frosted blur on every card. - Large glowing gradient
borders. - Multiple translucent panels stacked over one another. - Blur
that makes text or evidence difficult to read.

## 5.2 Chiaroscuro imagery

Use abstract, carefully art-directed photography to communicate the idea
of a digital shadow and optical inspection.

Preferred imagery: - Slit-light across dark architectural surfaces. -
Vertical reeded/fluted glass and refracted light. - Hard light against
deep shadow. - Reflections, translucent layers, silhouettes, controlled
focus. - Macro details of glass, metal, lenses, apertures, and precision
instruments.

Avoid: - People staring at laptops. - Generic cybersecurity hoodies. -
Stock office teams. - Glowing brains, neural networks, robot heads. -
Padlock-on-cloud clichés. - Fake dashboards embedded in photographs.

Images should be high-contrast, low-saturation, and compositionally
quiet. Use image overlays only when needed to preserve text contrast.
Imagery supports the narrative; it must not compete with the interface.

## 5.3 Background treatments

Approved: - Solid Obsidian. - Subtle radial light falloff. - Sparse
dot-matrix fields. - Fine noise texture. - Thin grid lines. - A single
controlled slit of light or refractive band.

Avoid: - Large multicolor gradients. - Animated background particles. -
Constant cursor-following spotlights. - Heavy SVG filters across large
surfaces. - WebGL scenes that compete with the archive parser for device
resources.

------------------------------------------------------------------------

# 6. Iconography and graphic language

-   Use a consistent thin-to-medium stroke icon set.
-   Prefer simple line icons with clear semantic meaning.
-   Use the Optic dot-matrix mark as the distinctive brand signature.
-   Technical diagrams should use geometric primitives, connector lines,
    labels, and numbered steps.
-   Keep icon containers neutral. Sage is for active or confirmed
    states.
-   Never use an icon as the only indicator of a destructive, warning,
    or success state.
-   Do not mix filled cartoon icons with thin technical line icons.

### Graphic motifs

1.  Circular dot-matrix iris.
2.  Lens rings and focus brackets.
3.  Crosshair intersection markers.
4.  Vertical slit-light.
5.  Refracted line / split-view divider.
6.  Monospace telemetry labels.
7.  Thin modular connectors.

These motifs should form a coherent visual vocabulary. Do not introduce
unrelated decorative shapes.

------------------------------------------------------------------------

# 7. Motion and interaction system

## 7.1 Motion philosophy

Motion should feel **mechanical, damped, and optical**---like a lens
focusing, a scanner sweeping, or a precision instrument moving into
position.

Motion must: - Explain state changes. - Confirm user actions. - Reveal
information progressively. - Communicate scan progress only when tied to
real progress. - Remain subtle and fast enough not to slow down work.

Motion must not: - Bounce. - Wiggle. - Pulse continuously without
meaning. - Delay navigation or form completion. - Pretend that an
operation is progressing when it is not. - Hide essential information
behind an animation.

## 7.2 Timing and easing tokens

Suggested starting values:

``` css
:root {
  --motion-instant: 100ms;
  --motion-fast: 160ms;
  --motion-standard: 240ms;
  --motion-slow: 420ms;
  --motion-editorial: 700ms;

  --ease-standard: cubic-bezier(0.2, 0.7, 0.2, 1);
  --ease-enter: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-exit: cubic-bezier(0.4, 0, 1, 1);
  --ease-mechanical: cubic-bezier(0.22, 0.61, 0.36, 1);
}
```

Use: - 100--160ms for hover, focus, and small control feedback. -
160--240ms for tabs, accordions, and small panels. - 240--420ms for
drawers and layout transitions. - 500--800ms for editorial reveals, used
sparingly. - Avoid long animations in dense audit/report workflows.

## 7.3 Signature interaction: Intention vs. Inference focus split

Landing-page showcase: - Present an example of a user's intended signal
on one side. - Reveal a separate example of how a system may infer or
interpret that signal on the other. - Use a draggable vertical optical
divider or scroll-linked reveal. - The divider should have a clear
handle, keyboard-accessible controls, and a visible label. - The
inference side may use IBM Plex Mono and Sage evidence markers. - The
effect may include subtle reeded-glass distortion, but the underlying
text must remain readable. - Provide a static side-by-side fallback for
touch devices, reduced-motion preferences, and unsupported effects. -
Clearly label the content as an illustrative example, not a prediction
of a real employer, officer, or platform decision.

## 7.4 Aperture dot-matrix loader

Use the Optic mark as a scan indicator instead of a generic spinner.

The loader should: - Animate dots in concentric or sequential groups. -
Reflect actual Web Worker progress events. - Display named milestones:
`FILES_PARSED`, `PRIVATE_CONTENT_DROPPED`, `PII_REDACTED`,
`PAYLOAD_READY`. - Include a textual progress description and, when
available, a real progress value. - Distinguish indeterminate work from
measurable work. - Stop immediately when work completes, fails, or is
cancelled. - Never invent percentage progress if the worker cannot
calculate it.

## 7.5 Scramble-to-redact animation

During local PII redaction: - Briefly animate a small preview line using
a restrained character-decode effect. - Resolve to explicit tokens such
as `[SELF_HANDLE]` and `[PERSON_14]`. - Keep the final token readable
and stable. - Do not expose real PII in telemetry, animation logs,
analytics, or screenshots. - Avoid prolonged scrambling or flashing
characters. - Provide a reduced-motion/static transformation for
accessibility.

## 7.6 Editorial scroll and reveals

-   Lenis may be used on marketing routes only.
-   Disable smooth scrolling inside audit, checkout, and report
    workspaces.
-   Use masked line-by-line headline reveals only for selected
    hero/section headings.
-   Do not animate every paragraph or card into view.
-   Respect `prefers-reduced-motion`.
-   Ensure anchors and browser navigation remain predictable.

## 7.7 Motion implementation principles

Recommended stack from the product direction: - `motion` for component
transitions, layout transitions, drag interactions, and scroll-linked
transforms. - `lenis` for marketing-only smooth scrolling. - CSS for
hover, focus, opacity, transforms, and small surface transitions. - SVG
filters or Canvas 2D only where a specific visual outcome justifies
them.

Avoid heavy Three.js/WebGL on the main landing page. The archive parser
and local scan are more important than decorative rendering.

------------------------------------------------------------------------

# 8. Product UX principles

## 8.1 Make the privacy boundary visible

Privacy should be explained at the point where the user makes a
decision, not hidden in a legal page.

At relevant moments, show: - What is processed locally. - What is
excluded locally. - What exact redacted data may be sent. - Why that
data is needed. - Whether a request requires an account or paid
entitlement. - What is stored locally and how to wipe it.

Do not claim "nothing ever leaves your device" if redacted snippets are
sent for inference. Use accurate wording such as: **"Your raw archive
stays on this device. Only the redacted snippets you approve are sent
for analysis."** Adjust the statement if actual implementation behavior
differs.

## 8.2 Explain findings, do not sensationalize them

Every finding should distinguish: - Observed evidence. - Potential
interpretation. - Confidence / strength of evidence, if supported by the
analysis model. - Why it may matter in the selected lens. - What the
user can do next. - What Optic cannot conclude.

Never turn an uncertain inference into a definitive claim. Avoid
fear-driven copy such as "This will destroy your visa" or "Recruiters
will reject you."

## 8.3 Progressive disclosure

Show the user the next useful action without overwhelming them: - Stage
1: simple, fast, understandable. - Stage 2: guided export instructions
with platform-specific clarity. - Stage 3: technical processing details
and privacy inspection for users who choose deeper analysis. - Report:
summary first, evidence and methodology available on demand.

## 8.4 No login wall before the instant check

The Stage-1 experience is anonymous. Do not force signup before lens
selection, age confirmation, handle inventory, and instant consistency
checking. Authentication belongs at purchase, voucher redemption, or
opt-in reminders as defined by the product flow.

## 8.5 Respectful language

Use plain, non-judgmental language: - "Potential inconsistency" rather
than "lie." - "Public signal" rather than "suspicious behavior." - "May
be interpreted as" rather than "will be seen as." - "Review this
evidence" rather than "fix your reputation." - "Not enough evidence"
rather than a fabricated score.

------------------------------------------------------------------------

# 9. Information architecture and page-level design

This section defines the intended experience for the Phase-1 routes in
the architecture. It does not add new product scope.

## 9.1 Marketing landing page `/`

**Goal:** Explain the problem, establish trust, show the product
mechanism, and guide visitors into the instant check.

Recommended sequence:

1.  **Navigation**
    -   Optic mark and wordmark.
    -   Links: How it works, Trust, For partners, relevant tools.
    -   Primary CTA: Start a check.
    -   Compact smoked-glass treatment only if the nav overlays a visual
        hero.
2.  **Hero**
    -   Oversized Aeonik Pro statement.
    -   Short, concrete explanation of personal inference intelligence.
    -   Primary CTA into `/start`.
    -   Secondary link to the privacy architecture / trust page.
    -   Chiaroscuro slit-light or reeded-glass visual.
    -   Sparse dot-matrix motif.
    -   Avoid generic AI copy and inflated claims.
3.  **Intention vs. Inference showcase**
    -   Interactive focus-split example.
    -   Clearly marked as illustrative.
    -   Explain how the same public signal can be interpreted
        differently by context.
4.  **Four context lenses**
    -   Career, Founder, Visa, Shadow.
    -   Each lens gets a short purpose statement and distinct neutral
        technical icon/marker.
    -   Do not assign unrelated colors to each lens. Sage remains the
        common active signal.
5.  **How it works**
    -   Stage 01: Instant check.
    -   Stage 02: Guided export.
    -   Stage 03: Local archive scan and redacted analysis.
    -   Explain which steps run locally and which require a network
        request.
6.  **Privacy architecture**
    -   Browser-first processing diagram.
    -   Raw archive remains local.
    -   Private DMs and excluded media are dropped locally.
    -   Redaction occurs locally.
    -   Exact outbound payload can be inspected before sending.
    -   One-click local wipe is available.
7.  **Why existing tools miss the gap**
    -   Use an editorial light section (Alabaster/Stone).
    -   Compare generic keyword/reputation tools with contextual,
        evidence-led interpretation.
    -   Be factual; do not make unsupported competitor claims.
8.  **Report preview**
    -   Show a restrained report excerpt with evidence, context, and
        action plan.
    -   Use Alabaster as a print-like surface.
    -   Keep sample data fictional and clearly labeled.
9.  **Trust / limitations**
    -   No guaranteed outcomes.
    -   Not legal advice.
    -   Not a visa approval predictor.
    -   No claim that a model knows exactly what a reviewer thinks.
10. **Final CTA and footer**

-   Clear action.
-   Links to privacy, terms, trust, partners, and tools.

## 9.2 Start and lens selection `/start`

**Goal:** Help the user choose a context and understand the boundaries
before starting.

Layout: - Compact top bar with Optic identity and a discreet exit/back
action. - Step metadata: `[ 01 / LENS SELECTION ]`. - Page title and one
short explanatory paragraph. - Four lens selection cards or a clean
single-select list. - Each option includes a title, short description,
and selected state. - 18+ affirmation and consent explanation placed
before the relevant action. - Primary CTA continues to the instant
check.

Behavior: - Selection must be keyboard accessible. - Selected state uses
a clear border, Sage marker, and textual indication. - No neon fill or
oversized icon. - Explain that Stage-1 can be used without creating an
account. - Do not imply that lens selection changes the user's
underlying data or guarantees a particular result.

## 9.3 Instant check `/audit/instant`

**Goal:** Provide a quick, low-friction first mirror of public signals
and consistency.

Layout: - Stepper showing Stage 1 of 3. - Clear explanation of the
inputs needed. - Handle inventory / public profile identifiers in a
focused form. - Platform labels and validation states. - Turnstile
should not become a visually dominant obstacle. - Result panel separates
observed public visibility from potential interpretation.

Behavior: - No login wall. - Provide clear loading, rate-limited,
unavailable, and error states. - Explain the limitations of a quick
check. - Offer a natural next step to guided export for deeper
analysis. - Do not display a fabricated "complete" score if the
underlying check is partial.

## 9.4 Export guide `/audit/export-guide`

**Goal:** Help users obtain their own platform archives safely and
correctly.

Layout: - Platform-specific guide cards or a step-by-step guide. - Clear
platform label, required export type, and expected file format. -
Numbered instructions with compact illustrations where helpful. -
Archive expiry reminders explained as optional. - Keep instructions
readable and task-focused.

Behavior: - Explain that the user downloads their own export from the
platform. - Do not ask for passwords, session cookies, or account
credentials. - Make it clear that Optic does not log into the user's
social accounts. - If an expiry reminder is offered, explain the email
and reminder timing before opt-in. - Keep platform-specific instructions
current in implementation; do not hardcode uncertain platform UI
screenshots as permanent truth.

## 9.5 Deep scan `/audit/deep-scan`

**Goal:** Make local archive processing understandable, inspectable, and
controllable.

Primary layout: - Stepper / stage indicator. - Upload or file selection
area. - Supported platforms and archive limits. - Local processing
status panel. - Scan milestones. - Payload inspection drawer. - Explicit
action to proceed with sending approved redacted snippets.

Key states: 1. **Idle:** Explain accepted archive formats and local
processing. 2. **File selected:** Show file name and size locally; never
send raw archive metadata unless required and disclosed. 3.
**Validating:** Show archive safety checks. 4. **Parsing:** Show real
worker progress when available. 5. **Filtering:** Explain that private
DMs, inbox content, raw video, and irrelevant/benign items are excluded
according to the parser rules. 6. **Redacting:** Show redaction progress
and token examples without revealing actual sensitive values. 7.
**Payload ready:** Show payload size, item count, and categories, if
available. 8. **Inspect payload:** Let the user inspect the exact
outbound content in a clear drawer. 9. **Awaiting approval:** Do not
send until the required user action is explicit. 10. **Analyzing:** Show
streamed progress/events from the API. 11. **Complete:** Offer report
view. 12. **Error / cancelled:** Explain what happened and what remains
local.

### Inspect Outbound Payload drawer

This is a high-trust component and must be exceptionally clear.

Include: - A plain-language explanation of what the payload contains. -
A clear statement that raw archives are not included. - Redacted
snippets in a readable, syntax-like view. - Tokenized placeholders such
as `[SELF]`, `[PERSON_14]`. - Payload size and item count. - Copy action
only if safe and useful. - Close action. - Explicit send/continue action
outside the scrollable payload content. - No hidden auto-send on drawer
open or close.

Use dark smoked glass only if the drawer overlays content. The payload
itself should use an opaque, high-contrast panel for legibility.

## 9.6 Report `/report/[scanId]`

**Goal:** Turn analysis into an understandable, evidence-led action
plan.

Recommended hierarchy:

1.  **Report header**
    -   Lens and region calibration.
    -   Scan date / report identifier.
    -   Clear statement of report scope and limitations.
    -   PDF export action.
2.  **Executive summary**
    -   Short summary of the strongest supported findings.
    -   Avoid an intimidating wall of scores.
    -   If a score is part of the approved PRD, explain what it measures
        and what it does not measure.
3.  **Signal overview**
    -   A compact grid of categories or sub-scores only where supported
        by the report schema.
    -   Sparklines use Sage for neutral/positive data.
    -   Amber/crimson only for actual caution/risk findings.
4.  **Evidence cards**
    -   Finding title.
    -   Observed evidence (redacted).
    -   Potential interpretation.
    -   Lens relevance.
    -   Confidence / evidence strength if available.
    -   Recommended action.
    -   Source/platform and date if available.
    -   Expand/collapse for details.
5.  **Consistency and timeline**
    -   Clear timeline or date-overlap visualization.
    -   Distinguish confirmed mismatch from missing data or uncertain
        chronology.
6.  **Repair plan**
    -   Actionable checklist.
    -   Prioritize by relevance and effort, not fear.
    -   Do not imply that following the plan guarantees an external
        outcome.
7.  **Methodology and limitations**
    -   Explain what was analyzed.
    -   Explain what was excluded.
    -   Explain what the model cannot know.
    -   Include legal / immigration boundary language where relevant.

### Report design rules

-   Use strong section hierarchy and generous whitespace.
-   Avoid dense dashboard bento grids for every finding.
-   Keep evidence readable and scannable.
-   Never expose raw PII in screenshots, logs, or analytics.
-   Report should remain useful when printed or exported to PDF.
-   Do not depend on color alone to communicate severity.

## 9.7 Checkout `/checkout`

**Goal:** Make payment and entitlement selection transparent and safe.

-   Use a focused, distraction-free layout.
-   Clearly identify the selected pass or subscription.
-   Show price, currency, included scans/rescans, validity, and renewal
    terms where applicable.
-   Show INR or USD pricing according to the product's currency logic.
-   Explain when account creation is required.
-   Voucher redemption should have clear success, invalid, expired, and
    already-used states.
-   Do not use fake countdowns, urgency banners, or misleading scarcity.
-   Payment success must be based on verified provider state, not a
    client-side redirect alone.

## 9.8 Trust page `/trust`

**Goal:** Prove the data boundary in plain language.

Use: - A clear browser-to-cloud architecture diagram. - "Stays on your
device" and "may be sent" sections with exact distinctions. - Data
minimization table. - Local wipe explanation. - Zero-retention inference
explanation only to the extent contractually and technically verified. -
A short explanation of what operational metadata is retained. - Security
controls in plain language.

Avoid vague "military-grade encryption" claims or absolute claims that
cannot be substantiated.

## 9.9 Partners `/partners`

**Goal:** Explain the partner voucher model for consultancies, career
centers, law firms, universities, and accelerators.

-   Editorial B2B layout.
-   Explain who the program is for.
-   Explain voucher-based access and what recipients receive.
-   Use a restrained workflow diagram.
-   Clear partner contact CTA.
-   Do not expose internal admin operations or private user scan
    details.

## 9.10 Legal pages and SEO tools

Legal pages: - Prioritize readability, plain-language hierarchy, and
accessible line lengths. - Use a calm document layout rather than
decorative marketing sections. - Clearly identify version/date and
relevant policy sections.

SEO tools: - Keep each tool focused on one task. - Reuse the same
typography, colors, input states, and trust language. - Make limitations
visible next to results. - Do not create a separate visual identity for
each micro-tool.

------------------------------------------------------------------------

# 10. Component system

Build reusable primitives before styling individual pages. Components
should have predictable variants and explicit states.

## 10.1 Navigation

-   Marketing nav: editorial, compact, may use smoked-glass surface on
    scroll.
-   Audit nav: minimal and task-focused; do not include distracting
    marketing links.
-   Report nav: report context and export actions.
-   Mobile nav: accessible menu with visible focus and Escape handling.

## 10.2 Buttons

Variants: - **Primary:** Sage fill with dark text, used for the single
main action in a section. - **Secondary:** Graphite surface with subtle
border. - **Tertiary:** Text/ghost action. - **Destructive:** Crimson
only for an actual destructive action, with confirmation where
appropriate. - **Quiet link:** Inline navigation action.

Rules: - One primary CTA per major decision area. - Button labels use
verbs: "Start instant check", "Inspect payload", "Send redacted data",
"Download report". - Include hover, active, focus-visible, disabled, and
loading states. - Loading labels should describe the operation; avoid
indefinite "Please wait". - Minimum interactive target: 44×44px where
practical.

## 10.3 Cards

Variants: - Standard surface card. - Editorial feature card. - Evidence
card. - Lens selection card. - Technical telemetry panel. - Light report
preview card.

Cards should have: - Consistent padding. - A clear title and optional
metadata. - A single visual hierarchy. - A subtle border. - No
unnecessary shadow. - No decorative glow by default.

## 10.4 Form controls

-   Labels remain visible; placeholders are not labels.
-   Provide helper text and clear validation messages.
-   Use explicit required/optional indicators.
-   Inputs use high-contrast text and clear focus rings.
-   Error text is concise and identifies how to recover.
-   Never clear valid user input after a validation error unless
    necessary.
-   Avoid tiny controls and icon-only affordances.

## 10.5 Status and severity

Use text plus a semantic icon/marker: - `Verified` - `In progress` -
`Needs review` - `Potential risk` - `Not enough evidence` -
`Unavailable` - `Failed`

Do not use status pills as decoration. Severity colors must match the
semantic state and the underlying evidence.

## 10.6 Stepper

-   Show stage number, title, and current status.
-   Completed steps use a restrained Sage marker.
-   Current step is clearly identified.
-   Future steps remain neutral.
-   On mobile, collapse to current step plus a compact progress summary.
-   Do not imply a step is complete until the underlying operation
    confirms completion.

## 10.7 Evidence card

Required content order: 1. Finding label and severity. 2. One-sentence
summary. 3. Evidence excerpt (redacted). 4. Interpretation and why it
matters. 5. Suggested action. 6. Optional source/time metadata. 7.
Methodology / confidence details in expandable content.

## 10.8 Drawer and modal

-   Use an opaque content surface over a dimmed backdrop.
-   Smoked-glass backdrop treatment is allowed, but the content itself
    must remain readable.
-   Drawer has a clear title, close control, and logical focus order.
-   Escape closes non-destructive dialogs.
-   Trap focus while modal is open and restore focus when closed.
-   Do not place critical send/delete actions where accidental clicks
    are likely.

## 10.9 Data visualization

-   Prefer small, purposeful charts.
-   Use Sage as the primary data series.
-   Use neutral gray for comparison/baseline.
-   Use amber/crimson only for supported risk states.
-   Include labels, units, and textual summaries.
-   Avoid 3D charts, gradients, ornamental gauges, and unexplained
    composite scores.
-   Make charts understandable without hover.

## 10.10 Empty, loading, error, and success states

Every async component needs all states designed: - Empty: explain what
belongs here and the next action. - Loading: show operation-specific
status. - Success: confirm what happened and next step. - Error: explain
what failed, whether local data remains, and how to retry. - Offline:
distinguish connectivity failure from local processing. - Cancelled:
confirm cancellation and what data remains. - Rate limited: explain when
the user can retry, if known.

------------------------------------------------------------------------

# 11. Responsive behavior

## 11.1 Breakpoint guidance

Use the project's Tailwind breakpoints as the implementation baseline,
with these design intentions:

-   **Small mobile:** 320--374px.
-   **Mobile:** 375--767px.
-   **Tablet:** 768--1023px.
-   **Desktop:** 1024--1439px.
-   **Wide desktop:** 1440px+.

## 11.2 Mobile rules

-   Single-column layouts by default.
-   Hero headline scales down without awkward line breaks.
-   Keep primary CTA visible early.
-   Convert multi-column evidence grids to stacked cards.
-   Convert side drawers to full-height sheets when needed.
-   Keep payload inspection readable with horizontal overflow only
    inside code-like blocks.
-   Use static side-by-side presentation instead of drag-only lens
    interactions where touch usability is poor.
-   Keep progress labels visible; do not rely on tiny dot animation.
-   Maintain comfortable tap targets and spacing.
-   Do not disable browser zoom.

## 11.3 Tablet and desktop rules

-   Use two-column layouts only when both columns remain readable.
-   Audit workspace may use a main column plus inspector panel.
-   Report can use a summary/sidebar layout on wide screens, but reading
    order must remain logical.
-   Use maximum widths to prevent excessively long text lines.
-   Avoid making the UI denser just because more horizontal space
    exists.

------------------------------------------------------------------------

# 12. Accessibility and inclusive design

Target WCAG 2.2 AA as the baseline.

Requirements: - Semantic HTML landmarks and heading order. - Keyboard
access for every interaction. - Visible `:focus-visible` state. - Proper
labels and descriptions for all inputs. - Accessible names for icon-only
controls. - Sufficient text and non-text contrast. - Do not use color
alone to convey state. - Respect `prefers-reduced-motion`. - Provide
static alternatives for animation-dependent interactions. - Announce
meaningful asynchronous status changes with appropriate live regions. -
Do not announce every percentage tick; announce milestone changes. -
Ensure drawers and dialogs manage focus correctly. - Support browser
zoom and reflow. - Captions/transcripts for any meaningful video
content. - Avoid flashing or rapid high-contrast animation.

------------------------------------------------------------------------

# 13. Privacy-first content and microcopy

## 13.1 Approved language patterns

Prefer: - "Processed locally in your browser." - "Your raw archive stays
on this device." - "Private messages are excluded before upload." -
"Review the exact redacted payload before sending." - "Only the approved
redacted snippets are sent for analysis." - "This is a potential
interpretation, not a guaranteed outcome." - "Optic cannot predict an
individual decision." - "You can wipe this local session at any time."

Use only when technically true in the shipped implementation.

## 13.2 Avoid

-   "100% anonymous" unless the complete flow supports that claim.
-   "Nothing leaves your device" when redacted inference payloads are
    sent.
-   "Guaranteed visa approval."
-   "Guaranteed job success."
-   "Your profile is dangerous."
-   "You are flagged."
-   "AI knows what recruiters think."
-   "Zero risk."
-   "Military-grade" without a precise, substantiated explanation.

## 13.3 System messages

System copy should be calm and specific.

Examples: - `Your archive is being processed on this device.` -
`Private inbox and direct-message files were excluded.` -
`PII redaction complete. Review the payload before continuing.` -
`No data has been sent yet.` -
`Analysis stream interrupted. Your local archive remains on this device.` -
`Local session cleared.`

Do not claim local data was wiped until the IndexedDB/local cleanup
operation has succeeded.

------------------------------------------------------------------------

# 14. Design tokens and CSS implementation starter

The following tokens are the implementation baseline. Adapt naming to
the existing codebase without changing the values or semantic intent.

``` css
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@400;500;600;700&display=swap');

/* Load licensed Aeonik Pro locally where available. */
:root {
  color-scheme: dark;

  --optic-obsidian: #0E0E0F;
  --optic-graphite: #2A2A2E;
  --optic-alabaster: #F7F6F2;
  --optic-stone: #E7E6E1;
  --optic-sage: #6F8F7F;
  --optic-amber: #C89B54;
  --optic-crimson: #B85450;

  --background: var(--optic-obsidian);
  --foreground: var(--optic-alabaster);
  --surface-1: #151517;
  --surface-2: #1C1C1F;
  --surface-3: #242428;
  --surface-light: var(--optic-alabaster);
  --surface-light-alt: var(--optic-stone);

  --text-primary: #F7F6F2;
  --text-secondary: rgba(247, 246, 242, 0.72);
  --text-muted: rgba(247, 246, 242, 0.48);
  --text-on-light: #171719;
  --text-on-light-muted: #62625F;

  --border-subtle: rgba(231, 230, 225, 0.08);
  --border-default: rgba(231, 230, 225, 0.12);
  --border-strong: rgba(231, 230, 225, 0.18);

  --success: var(--optic-sage);
  --warning: var(--optic-amber);
  --danger: var(--optic-crimson);
  --focus-ring: #A6C0B1;

  --font-display: 'Aeonik Pro', 'Inter', Arial, sans-serif;
  --font-sans: 'Inter', Arial, sans-serif;
  --font-mono: 'IBM Plex Mono', 'SFMono-Regular', Consolas, monospace;

  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --radius-xl: 18px;
  --radius-pill: 999px;

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
  --space-20: 80px;
  --space-24: 96px;

  --motion-instant: 100ms;
  --motion-fast: 160ms;
  --motion-standard: 240ms;
  --motion-slow: 420ms;
  --motion-editorial: 700ms;

  --ease-standard: cubic-bezier(0.2, 0.7, 0.2, 1);
  --ease-enter: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-exit: cubic-bezier(0.4, 0, 1, 1);
  --ease-mechanical: cubic-bezier(0.22, 0.61, 0.36, 1);

  --shadow-panel: 0 12px 36px rgba(0, 0, 0, 0.22);
  --glass-dark: rgba(14, 14, 15, 0.72);
}

html {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans);
}

body {
  min-width: 320px;
  background: var(--background);
  color: var(--text-primary);
  font-size: 16px;
  line-height: 1.55;
}

::selection {
  color: var(--optic-obsidian);
  background: var(--optic-sage);
}

:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 3px;
}

.optic-hairline {
  border: 1px solid var(--border-subtle);
}

.optic-metadata {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.optic-glass {
  background: var(--glass-dark);
  border: 1px solid var(--border-default);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Tailwind CSS v4 integration notes

-   Map the semantic CSS variables into the project's `@theme` block.
-   Keep raw palette tokens and semantic role tokens separate.
-   Prefer utilities that reference semantic roles (`bg-background`,
    `text-foreground`, `border-subtle`) over hardcoded hex values
    scattered through components.
-   Do not create dozens of one-off color utilities.
-   Keep typography families centralized.
-   Use CSS variables for motion durations and easing so the system can
    be tuned globally.
-   Do not introduce a second design-token source that conflicts with
    this document.

------------------------------------------------------------------------

# 15. Performance and implementation constraints

Visual quality must not compromise the local archive-processing
experience.

-   Avoid heavy WebGL/Three.js scenes on the marketing homepage.
-   Keep background effects CSS/SVG/Canvas 2D and small in scope.
-   Lazy-load non-critical imagery and below-the-fold media.
-   Avoid large blur surfaces and expensive filters over full-screen
    regions.
-   Do not run decorative animation while the archive worker is under
    heavy load if it affects responsiveness.
-   Keep Lenis limited to marketing routes.
-   Keep audit/report scrolling native and responsive.
-   Avoid layout shift from late-loading fonts and images.
-   Reserve image dimensions/aspect ratios.
-   Respect reduced-motion settings.
-   Aim for excellent Core Web Vitals; a Lighthouse score is a
    performance target, not a reason to remove meaningful accessibility
    or trust information.

------------------------------------------------------------------------

# 16. Design QA checklist

Before a page or component is considered complete, verify:

### Brand and visual quality

-   [ ] Uses Clinical Optical Noir direction.
-   [ ] Obsidian, Graphite, Alabaster, Stone, and Sage are used
    according to their roles.
-   [ ] Amber and Crimson appear only for genuine caution/risk/error
    states.
-   [ ] Typography roles are consistent.
-   [ ] Structural hairlines are subtle and aligned.
-   [ ] Dot-matrix motif matches the supplied Optic identity.
-   [ ] No generic neon AI gradients or blanket glassmorphism.
-   [ ] Imagery follows the chiaroscuro / optical direction.

### UX and content

-   [ ] The page has one clear primary action.
-   [ ] User-facing language is plain, respectful, and non-alarmist.
-   [ ] Findings distinguish evidence from interpretation.
-   [ ] Limitations are visible where relevant.
-   [ ] No unsupported outcome guarantees or legal claims.
-   [ ] All empty/loading/error/success states are designed.

### Privacy and trust

-   [ ] Local processing is accurately described.
-   [ ] Raw archives are never presented as uploaded.
-   [ ] Exact outbound payload can be inspected before sending.
-   [ ] User approval is explicit where required.
-   [ ] Local wipe is available and success is only confirmed after
    completion.
-   [ ] No PII appears in telemetry or UI debug output.

### Interaction and accessibility

-   [ ] Keyboard navigation works.
-   [ ] Focus state is visible.
-   [ ] Controls have accessible names and labels.
-   [ ] Color is not the only state indicator.
-   [ ] Reduced-motion alternative works.
-   [ ] Drawers/modals manage focus correctly.
-   [ ] Mobile layout works at 320px and above.
-   [ ] Browser zoom and reflow work.

### Performance

-   [ ] No unnecessary WebGL scene.
-   [ ] No heavy blur across large surfaces.
-   [ ] Marketing-only smooth scrolling is isolated.
-   [ ] Audit/report scrolling remains native.
-   [ ] Decorative effects do not interfere with worker processing.
-   [ ] Fonts and images do not cause avoidable layout shift.

------------------------------------------------------------------------

# 17. Non-goals and scope protection

This design document does not authorize new Phase-1 product features.

Do not add: - A social feed or public user profile. - Public
leaderboards or competitive reputation scores. - Automated social
account login or scraping. - Server-side archive storage. - Server-side
raw-post databases or vector databases. - Background surveillance or
continuous monitoring. - Guaranteed hiring, visa, or legal outcome
predictions. - Decorative AI chat interfaces unrelated to the defined
workflows. - Heavy 3D/WebGL landing-page experiences. - New product
lenses beyond Career, Founder, Visa, and Shadow.

If a proposed design requires a new data collection, server-side
persistence, or inference capability, treat it as a product/architecture
change requiring explicit approval---not a design implementation detail.

------------------------------------------------------------------------

# 18. Final design principle

**Optic should feel like a precision instrument that gives people
clarity without taking control away from them.**

Every visual decision should reinforce one or more of these ideas:

1.  See the signal clearly.
2.  Understand the context.
3.  Inspect what leaves the device.
4.  Separate evidence from inference.
5.  Act without fear or false certainty.

When in doubt, remove decoration, improve hierarchy, clarify the data
boundary, and make the next action obvious.
