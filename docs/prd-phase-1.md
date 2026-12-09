# **Optic — Phase-1 MVP Product Requirements Document (PRD), User Flow & Page-by-Page Blueprint (v2.0)**

**Document Version:** 2.0 (Global Multi-Country Personal Inference Intelligence Edition)  
**Target Launch Window:** December 2026 – February 2027  
**Category:** Personal Inference Intelligence — The Consumer Defense Layer  
**Target Markets:** India, United States, UK, EU, and Global English-Speaking Corridors (18+)  
**Architecture Model:** Hybrid Zero-Knowledge (Browser-Local Web Worker Archive Parsing & PII Redaction \+ Ephemeral Zero-Data-Retention Cloud Inference)  
**Status:** Ready for Engineering, Design, Compliance & Multi-Country Launch Execution

# **1\. Executive Summary & Category Vision**

## **1.1 The Category: Personal Inference Intelligence**

AI has made behavioral inference virtually free. Previously, only large governments or intelligence institutions could profile individuals at scale. Today, every recruiter, ATS pipeline, investor, lender, admissions officer, consular system, and automated workflow tool runs inference on fragmented public traces.  
The world is shifting from *"What data exists about you?"* to *"What conclusions can be drawn from that data?"*  
Individuals know their intentions (*"I am an ambitious, technical founder"* or *"I am a strong senior engineer"*). Automated systems and institutional reviewers only see traces—posts, replies, photos, timeline gaps, writing style, associations, and forgotten search residue—and infer something very different (*"Unclear positioning, high variance, inconsistent dates, possible credibility risk"*).  
**Optic closes the gap between intention and inference.** Existing categories fail this job:

* **Privacy / Broker Removal Tools** (DeleteMe, Aura) only suppress data brokers or require U.S. SSNs.  
* **Bulk Deletion Utilities** (Redact.dev) wipe history indiscriminately—hurting job seekers (where 47% of employers penalize "invisible" candidates) and triggering obstruction suspicion for visa applicants.  
* **Personal Branding Tools** only help you write new posts.  
* **Reputation Monitoring Tools** (BrandYourself) track mentions or SEO links after damage occurs.  
* **Background-Check Screeners** (Ferretly, Fama, Kroll) serve institutions, not individuals.

Optic is the first **privacy-first, individual-owned Personal Inference Intelligence platform**: before the world scores you across contexts, Optic lets you privately see what algorithms and human reviewers are likely to infer from your digital shadow—and gives you an evidence-based Signal Repair Plan.

## **1.2 Strategic Unification: Broad Global Platform \+ High-Stakes Context Lenses**

Version 2.0 unifies Optic's global consumer pitch (\$240B TAM; \$8.4B SAM across 70M+ students, job seekers, and footprint-anxious professionals in the U.S. and India; \$50M 5-year SOM) with empirical market and regulatory reality across multiple countries:

1. **One Horizontal Engine, Four Selectable Context Lenses (Audience Simulators):** Rather than boxing Optic into a single visa-only tool, Phase-1 launches as a global Personal Inference Intelligence platform powered by four launch lenses:  
   1. **Recruiter & Career Lens (Evergreen Global Volume Engine — U.S., India, UK, EU):** In late 2026, automated and social screening is ubiquitous. Across U.S. and global benchmarks, 90% of hiring managers review public profiles (76% in IT, \~80% in executive search, 91% in India BFSI), 50.5% of U.S. job seekers report receiving zero-human-feedback rejections with 63.8% suspecting AI decided their fate, and in India 78% of IT firms deploy AI screening across 500–2,000 applications per role. Meanwhile, 47% of employers are less likely to interview candidates with no visible footprint. Optic diagnoses both hiring red flags and weak/unfocused career signals.  
   2. **Founder & Credibility Lens (High-ACV & Viral Wedge — U.S., India, Global):** Directly operationalizes the "Intention vs. Inference" mirror for founders, creators, consultants, and executives raising capital or closing enterprise buyers—surfacing narrative drift, credential/bio inconsistencies, thin proof of execution, and old threads before investor or partner diligence.  
   3. **Visa & Global Mobility Lens (High-Urgency Conversion Wedge — India-to-U.S. & Global Corridors):** Addresses acute mandatory 5-year handle disclosure (Form DS-160) and public-profile vetting mandates impacting \~500,000 Indian applicants and \~1.6 million global U.S.-bound applicants annually (F-1/M-1, J-1, H-1B/H-4, B1/B2), plus cross-border travel readiness.  
   4. **General "Digital Shadow" Lens (Top-of-Funnel Viral Hook — Global):** Answers *"What does a stranger, scammer, or algorithm conclude about me?"*—surfacing exposed personal traces, forgotten accounts, and unintended behavioral inferences.  
2. **Hard Legal Boundary (18+ Only at Launch):** Under-18 high-school University Admissions is explicitly excluded from Phase-1 marketing (Admissions applies only to 18+ postgraduate/MS/MBA applicants). Enforcing a strict 18+ gate protects Optic from India's DPDP Act Rules 10–11 verifiable parental consent mandates (penalties up to ₹200 crore) and U.S. COPPA liabilities while preserving the entire adult global SAM.  
3. **Solve the Archive-Only UX Cliff with 3-Stage Progressive Ingestion:** Official Meta (Instagram/Facebook) exports take 3 to 30 days and expire in 4 days. Phase-1 delivers an instant **Intention-vs-Inference Mirror in under 3 minutes** via public profiles, pasted text, and document cross-checks—followed optionally by guided archive export orchestration and Zero-Knowledge Deep Local Archive scanning.  
4. **Hybrid Zero-Knowledge Architecture:** Replaces `opticv1`'s unscalable local Ollama setup (`127.0.0.1:11434`) and avoids Mobile Safari's 5 GB WebGPU tab crash limit by parsing raw ZIP archives and redacting PII 100% locally in a Web Worker, escalating only redacted risk candidates to an ephemeral AWS Bedrock Zero-Data-Retention endpoint (`data_retention_mode: none`).

## **1.3 Phase-1 North Star & Launch Validation Gates (Dec 2026 – Feb 2027\)**

| Metric Category | Target KPI | Validation Gate for Phase-2 |
| :---- | :---- | :---- |
| **Activation** | Time to First Inference Mirror (Stage-1) | Under 3 minutes, zero login required |
| **Viral Sharing** | Anonymized Before/After Mirror Card Share Rate | \>= 12% of completed free previews |
| **Conversion** | Free Preview to Paid Pass or Subscription | \>= 8% (India) / \>= 12% (U.S. & Global) |
| **Unit Economics** | Variable COGS per Deep Local Archive Scan | \<= \$0.30/scan (\>90% gross margin) |
| **Acquisition** | Blended B2C CAC across India & U.S. | \<= \$4.00 India / \<= \$7.00 U.S. & Global |
| **B2B2C Traction** | Pilot Institutional/Consultancy/Accelerator Deals | 5+ signed voucher pilots across India & U.S. |

| Compliance & Trust | Refund Rate & UPL/FCRA Audit | \< 1.0% refunds; 0% UPL or FCRA violations |
| :---- | :---- | :---- |

# **2\. Multi-Country Target Personas & Jobs-to-be-Done (JTBD)**

## **2.1 Persona A: Maya — Job Seeker / Early-to-Mid-Career Tech Professional (U.S., UK, India — Ages 21–35)**

* **Context:** Applying to competitive software, product, or finance roles on LinkedIn/Naukri where automated screening and recruiter social checks decide callbacks within minutes.  
* **Intention vs. Inference Gap:** Thinks her profiles show a capable builder; worries an ATS or recruiter sees mismatched resume/LinkedIn dates, an unclear career narrative, or old college tweets/Reddit threads.  
* **JTBD:** "Show me what a recruiter or AI hiring system actually infers from my public footprint, catch resume contradictions, and tell me what to fix *without* wiping my presence and looking invisible."

## **2.2 Persona B: Rohan / Alex — Startup Founder, Indie Builder, or Consultant (U.S., India, Global — Ages 22–42)**

* **Context:** Preparing for seed fundraising, enterprise sales, or high-trust advisory deals.  
* **Intention vs. Inference Gap:** Thinks *"My online presence says I am ambitious, technical, and creative."* Actually projects *"High-upside but unfocused, technically curious but thin proof of execution, hard to categorize."*  
* **JTBD:** "Give me a brutal, private mirror of how an investor or buyer reads my digital footprint across X, LinkedIn, GitHub, and open web—and give me an exact signal-repair plan."

## **2.3 Persona C: Aarav & Priya — International Students & Global Mobility Workers (India-to-U.S. & Global — Ages 18–38)**

* **Context:** Indian F-1/MS applicants and H-1B/H-4 tech workers preparing for consular interviews or international travel stamping.  
* **Core Anxiety:** Forgetting a 5-year handle on Form DS-160, mismatched dates between LinkedIn and visa petitions, locked profiles, or Hinglish/college posts getting misinterpreted once profiles go public.  
* **JTBD:** "Help me inventory every handle from the last 5 years, verify document consistency, and privately scan my social archives *before* switching accounts public—without storing my data on any server."

## **2.4 Persona D (B2B2C Buyers): Career Centers, Accelerators, Consultancies & Mobility Firms (India & U.S.)**

* **Context:** University career services, coding bootcamps, startup accelerators, Indian study-abroad consultancies, and immigration law practices.  
* **JTBD:** "Give our cohort a private, employee/student-owned digital footprint audit via single-use voucher codes so we improve placement, fundraising, and visa outcomes with zero institutional liability for touching private accounts."  
* **Minors (Under 18):** Hard-blocked via mandatory 18+ affirmation (India DPDP Rules 10–11 & U.S. COPPA boundary).  
* **Third-Party Surveillance / Employer Screening:** Strictly prohibited by Terms of Service and architecture. Optic is exclusively a **first-party self-audit tool** owned by the individual—preserving Optic's absolute exemption from U.S. FCRA Consumer Reporting Agency (CRA) classification.

# **3\. Product Scope: Phase-1 Launch MVP vs. Pitch Deck Expansion (Phases 2–4)**

## **3.1 Phase-1 Launch MVP Scope (Complete & Launch-Ready)**

1. **Compliance-First Entry & Context Calibration (`/start`):**  
   * Mandatory 18+ age affirmation and clean, zero-dark-pattern consent (India CCPA E-Commerce Amendment Rules 2026 compliant).  
   * **Context Lens Selector:** `Recruiter & Career`, `Founder & Credibility`, `Visa & Global Mobility` (with sub-selection for F-1/M-1, J-1, H-1B/H-4, B1/B2 and interview urgency), or `General Digital Shadow`.  
   * **Intended Signal Input (1-Line Prompt):** User selects a preset or types how they *intend* to be perceived (e.g., *"Focused AI systems engineer"*, *"Credible B2B SaaS founder"*, *"Compliant F-1 CS applicant"*).  
   * Optional inline **Partner Voucher Code** redemption.  
2. **Stage-1: Free 3-Minute Instant Mirror (`/audit/instant` — No Login Required):**  
   * **Handle & Footprint Inventory:** Quick selector for active, dormant, and deleted accounts across LinkedIn, X, Instagram, Reddit, GitHub, YouTube, TikTok, Discord, Quora, Threads, and regional platforms (ShareChat, Moj). For the Visa Lens, automatically includes the official 5-year DS-160 dropdown vs. "Other" platform checklist.  
   * **Logged-Out Public Surface & Forgotten Account Check:** Checks whether entered handles are publicly accessible vs. locked/private and runs a strictly logged-out open-web search for forgotten public profiles or search residue linked to the user's name/email.  
   * **Cross-Document Consistency Matcher:** User pastes their Resume / Investor Bio / DS-160 history alongside LinkedIn text (or drops a LinkedIn PDF parsed locally in-browser). Flags date gaps, employer name variations, and title/narrative contradictions.  
   * **Quick Text / Bio Paste (Up to 12,000 chars):** Instant analysis of bios, pinned posts, or recent threads.  
   * **Free Preview Output:** Renders the **Before/After Intention-vs-Inference Mirror**, key alert counts (contradictions, forgotten/private handles, signal gaps), and unlocks the **top 2 evidence cards** in full, plus an optional shareable anonymized Inference Card.  
3. **Stage-2: Guided Asynchronous Export Orchestrator (`/audit/export-guide`):**  
4. Visual step-by-step export cards with direct deep links for **Instagram, X (Twitter), LinkedIn ("larger archive"), Reddit, and Facebook**.  
   * Guides users to select **JSON format** and **Low Media Quality** for fast downloads.  
   * Optional opt-in **48h / 72h Expiry Reminder** (Email or WhatsApp) so users don't miss Meta's 4-day download expiration window.  
5. **Stage-3: Zero-Knowledge Deep Local Archive Audit (`/audit/deep-scan`):**  
6. **Web Worker Streaming Parser:** Extracts Instagram, X, LinkedIn, and Reddit ZIP/JSON/HTML exports 100% inside the browser without UI freeze (strict 500 MB / 5,000-file caps).  
   * **Local Privacy Scrubber & Transparency Inspector:** Automatically discards private DMs and raw video locally; redacts names, handles, emails, phones, and third-party commenters into reversible local tokens (`[SELF_HANDLE]`, `[PERSON_1]`). Includes an expandable **"Inspect Exact Payload Leaving Your Browser"** drawer so technical users can verify zero raw data leakage.  
   * **Hybrid Zero-Data-Retention AI Engine:** Local pre-filtering drops benign content; redacted risk candidates stream via Server-Sent Events (SSE) to AWS Bedrock (`data_retention_mode: none`, Claude Haiku 5.5 triage \+ Claude Sonnet 5.5 deep contextual/cultural reasoning).  
7. **The Shadow-Score Mirror & Dual-Track Signal Repair Plan (`/report/[scanId]`):**  
   * **Intention vs. Inference Mirror:** Contrasts *"What You Think You Project"* against *"What an \[Audience\] System Actually Infers"* across the selected lens (and multi-lens tabs on paid plans).  
   * **4 Calibrated Sub-Scores** (populated strictly from real LLM structured output, zero fabricated offsets):  
     * **1\. Narrative & Positioning Clarity** (Focus, credibility, proof of execution vs. variance)  
     * **2\. Cross-Source Consistency** (Dates, titles, employers, handle completeness across docs & web)  
     * **3\. Audience & Policy Risk Exposure** (Hiring red flags, investor diligence friction, or visa/mobility triggers)  
     * **4\. Privacy & Residue Hygiene** (Exposed PII, forgotten public accounts, over-shared personal metadata)  
   * **Dual-Track Action Playbook (Risk Hygiene \+ Signal Strengthening):** Assigns every finding a non-destructive verdict: `Keep / Safe`, `Strengthen Signal (Rewrite/Pin)`, `Fix Fact / Date Mismatch`, `Prepare Honest Context`, `Gradual Review / Archive`, or `Escalate to Licensed Professional` (for severe legal/immigration flags). Includes concrete bio/positioning rewrite suggestions and explicitly warns against destructive overnight mass-deletion.  
   * **Client-Side PDF Report (`jsPDF`):** Generates a clean, downloadable audit dossier locally in the browser.  
8. **Dual-Track Transparent Monetization & B2B2C Vouchers (`/checkout`, `/partners`):**  
   * Geo-localized INR (Cashfree/Razorpay UPI & Cards) and USD/Global (Stripe) pricing combining **One-Time Audit Passes** (for episodic buyers) with an explicitly **Opt-In Shadow Shield Subscription** (for ongoing founders, job seekers, and travelers), plus **Single-Use Partner Voucher Codes** for B2B2C pilots.  
9. **Multi-Country Compliance & Trust Infrastructure (`/trust`, `/legal/*`):**  
   * **India CCPA E-Commerce Amendment Rules 2026 (Effective Jan 1, 2027):** Public Rule 4 Dark-Pattern Self-Audit Certificate, Grievance Officer contact with 48-hour acknowledgement & 30-day resolution SLA, 30-day lowest prior price display on any discount, zero dark patterns or subscription traps.  
   * **U.S. / Global Boundaries:** First-party self-audit architecture (FCRA exemption) and strict UPL-safe prompt guardrails (no legal advice, no approval odds, no DS-160 omission advice).

## **3.2 Unified Expansion Roadmap (Mapping Phase-1 to Pitch Deck Stages 2–4)**

# **4\. End-to-End User Flow Architecture**

The UX is engineered around **progressive trust and zero-wall instant insight**: users experience the "Intention vs. Inference" mirror in under 3 minutes before creating an account or paying.

## **4.1 The 6-State User Journey**

1. **State 1: Discovery & Entry (`/`, `/tools/*`)**  
   * User arrives from X/LinkedIn viral inference cards, Product Hunt, Reddit (`r/cscareerquestions`, `r/startups`, `r/USVisaIndians`, `r/f1visa`), Google search, or a partner voucher link.  
   * Primary CTA: **"See What Systems Infer About You (Free 3-Min Check)"**.  
2. **State 2: Lens Selection, Intended Signal & 18+ Gate (`/start`)**  
   * User picks their primary Context Lens (`Recruiter & Career`, `Founder & Credibility`, `Visa & Mobility`, or `Digital Shadow`) and enters/selects their 1-line **Intended Signal**.  
   * If `Visa & Mobility` is chosen, reveals Visa Class and Interview Urgency (`< 7 days`, `1–4 weeks`, `30+ days`).  
   * User checks two clean, unchecked boxes: **18+ Age Affirmation** and **First-Party Informational Self-Audit Consent**.  
   * Optional: Redeems a **Partner Voucher Code** inline.  
3. **State 3: Stage-1 Instant Mirror (`/audit/instant` — Free, No Login)**  
   * **Step 3A — Handle & Surface Inventory:** User selects platforms and enters public handles (with optional 5-year DS-160 checklist mode for Visa Lens).  
   * **Step 3B — Logged-Out Public & Forgotten Footprint Check:** Checks public visibility and discovers forgotten public profiles/search residue tied to the user's name/email.  
   * **Step 3C — Document Consistency & Quick Text Input:** User pastes Resume / Bio / DS-160 alongside LinkedIn text (or drops LinkedIn PDF locally) and optionally pastes recent posts/bios.  
   * **Instant Preview Result:** Displays the **Before/After Intention-vs-Inference Mirror**, Consistency & Residue alert counts, top 2 evidence cards unlocked, and a 1-click **"Share Anonymized Inference Card"** button (zero PII) for organic growth.  
4. **State 4: Transparent Paywall & Checkout (`/checkout`)**  
   * Presents clear choice between **One-Time Deep Audit Pass** (unlocks all 4 lenses, full consistency report, Export Orchestrator, Deep Local Archive Scan, Signal Repair Plan, and 1 re-scan within 45 days) and **Opt-In Shadow Shield Monthly** (unlimited multi-lens re-runs \+ quarterly monitoring, 1-click cancel).  
   * Triggers Passwordless Magic Link / Google OAuth *only here* so the user can return later with their ZIP archives.  
5. **State 5: Stage-2 Asynchronous Export Hub (`/audit/export-guide`)**  
   * Pre-populated export guides with deep links for Instagram, X, LinkedIn ("larger archive"), Reddit, and Facebook \+ optional **48h / 72h Expiry Alarm** (Email/WhatsApp).  
6. **State 6: Stage-3 Zero-Knowledge Deep Scan & Interactive Report (`/audit/deep-scan` \-\> `/report/[scanId]`)**  
   * User drops `.zip` or folder into the browser. Web Worker extracts text locally, drops private DMs, filters benign items, and redacts PII.  
   * User inspects the exact outbound JSON in the **"Inspect Outbound Payload"** drawer and clicks **"Run Zero-Data-Retention Inference"**.  
   * Real SSE progress streams into `/report/[scanId]`, displaying the multi-lens Shadow-Score Mirror, Evidence Cards, Dual-Track Signal Repair Plan (Hygiene \+ Strengthening), and client-side `jsPDF` export.

## **4.2 Edge Cases & Recovery Flows**

* **Oversized Archive (\>500 MB):** Web Worker intercepts before decompression, pauses safely, and instructs the user to upload only the text/activity JSON subfolder or re-export with "Low Media Quality".  
* **High-Severity Legal / Immigration / Compliance Flag:** Renders a calm **Licensed Professional Escalation Banner** with a one-click export of flagged items (never offering legal strategy or approval odds).  
* **Mid-Scan Refresh / Privacy Wipe:** Local state persists in IndexedDB so refresh never loses work, paired with a prominent **"Wipe All Local Browser Data"** button that purges IndexedDB immediately.

# **5\. Page-by-Page Website Blueprint (10 Core Routes)**

All pages build directly on Optic's dark, atmospheric, glassmorphic visual system (`app/globals.css`, `app/components/optic-ui.tsx`)—crisp slate/obsidian surfaces, high-contrast typography, calm clinical precision, and zero fear-mongering UI traps.

## **Page 1: `/` — Global Landing Page (Category & Conversion Hub)**

* **Top Nav:** Optic Logo \| `How It Works` \| `Context Lenses` \| `Free Tools` \| `Privacy Proof` \| `For Organizations` \| `Pricing` \| CTA: `Run Free Check`.  
* **Section 1 — Hero:**  
  * Headline: *"The world is already shadow-scoring you. See what systems infer—privately."*  
* Subheadline: *"Optic shows you what recruiters, investors, consular officers, and algorithms actually conclude from your digital footprint—then gives you an evidence-based repair plan inside your browser."*  
  * Primary CTA: `See Your Free Inference Mirror (3 Mins)` \| Secondary CTA: `Explore Sample Before/After Report`.  
  * Trust Strip: `100% Local Archive Parsing` \| `Zero-Data-Retention AI (AWS Bedrock)` \| `First-Party Self-Audit Only` \| `Strictly 18+`.  
* **Section 2 — Interactive Before/After Mirror Showcase (Slide 9 Brought to Life):**  
  * Interactive toggle tabs (`Founder`, `Job Seeker`, `Visa Applicant`, `Digital Shadow`) contrasting *"What You Think You Project"* vs. *"What Systems Actually Infer"* \+ concrete evidence and repair steps.  
* **Section 3 — Why Existing Tools Miss the Gap:**  
  * Clean 4-column visual contrasting Privacy/Deletion Tools, Personal Branding Tools, Institutional Screeners, and **Optic (Personal Inference Intelligence)**.  
* **Section 4 — 3-Stage Progressive Workflow & Zero-Knowledge Proof:**  
  * Shows Stage 1 (3-Min Instant Mirror) \-\> Stage 2 (Guided Export) \-\> Stage 3 (In-Browser Deep Scan) alongside the client-vs-cloud data boundary diagram.  
* **Section 5 — Geo-Localized Transparent Pricing (INR / USD):**  
  * Free Mirror (₹0 / \$0) \| One-Time Deep Audit Pass (₹499–₹999 India / \$19–\$29 Global) \| Opt-In Shadow Shield (₹299/mo India / \$9/mo Global, 1-click cancel).  
* **Section 6 — FAQ & Multi-Country Compliance Footer:**  
  * Links to `/trust`, `/legal/ccpa-certificate`, Grievance Officer SLA, DPDP Privacy Notice, and FCRA/UPL Terms.

## **Page 2: `/start` — Lens Selection, Intended Signal & 18+ Gate**

Centered glass card (max-width 680px) with 4 selectable Context Lens cards, 1-line **Intended Signal** input (with quick-fill chips per lens), conditional Visa sub-options, two clean unchecked legal boxes (18+ affirmation \+ first-party informational consent), optional Partner Voucher input, and `Start Free 3-Minute Audit ->`.

## **Page 3: `/audit/instant` — Stage-1 Instant Audit Workspace**

3-step horizontal stepper with a live right-hand **Inference Readiness Preview**:

* **Step 1:** Platform & Handle Inventory (dynamically adapts to lens; includes DS-160 5-year dropdown \+ "Other" platforms when Visa Lens is active).  
* **Step 2:** Logged-Out Public Visibility & Forgotten Residue Check.  
* **Step 3:** Cross-Document Consistency (Resume / Pitch Bio / DS-160 vs. LinkedIn text or local PDF) \+ Optional Quick Text Paste (up to 12,000 chars).

Renders inline **Free Before/After Mirror Preview** with top 2 evidence cards, shareable anonymized inference card, and transparent upgrade path.

## **Page 4: `/audit/export-guide` — Stage-2 Guided Export Orchestrator**

Pre-populated cards for Instagram, X, LinkedIn ("larger archive"), Reddit, and Facebook with estimated wait badges, 3-step JSON click paths, direct deep links, status toggles (`Not Started` / `Requested` / `Downloaded`), and opt-in **48h / 72h Expiry Alarm**.

## **Page 5: `/audit/deep-scan` — Stage-3 Zero-Knowledge Archive Scanner**

Multi-archive drag-and-drop zone (`.zip` or folder) with **Live Web Worker Telemetry** (`Files Extracted`, `Private DMs Discarded Locally`, `Benign Posts Filtered`, `PII Tokens Redacted`), the interactive **"Inspect Outbound Payload"** JSON drawer, and real **SSE streaming progress** during AWS Bedrock ZDR analysis.

## **Page 6: `/report/[scanId]` — Interactive Shadow-Score Mirror & Signal Repair Dashboard**

* **Header:** Active Lens Switcher (switch between Career, Founder, Visa, Digital Shadow views on paid plans), Timestamp, **"Wipe Local Data"** button, and `Download PDF Dossier` button.  
* **Section 1 — Before/After Intention-vs-Inference Mirror:** Prominent side-by-side judgment summary showing *Intended Signal* vs. *Inferred Signal* and *Primary Access Risk*.  
* **Section 2 — 4 Real Structured Sub-Scores:** `Narrative & Positioning Clarity`, `Cross-Source Consistency`, `Audience & Policy Risk Exposure`, and `Privacy & Residue Hygiene`.  
* **Section 3 — Filterable Evidence Cards:** Platform, date, re-hydrated excerpt, why an algorithm/reviewer flags it, **Regional/Cultural Calibration Note** (e.g., Hinglish/U.S. slang false-positive protection), and Verdict Badge.  
* **Section 4 — Dual-Track Action Checklist:** Tab 1 \= **Risk Hygiene** (fix date mismatches, archive genuine liabilities, disclose handles, avoid overnight mass-deletion); Tab 2 \= **Signal Strengthening** (AI-drafted bio rewrites, pinned-post positioning, proof-of-execution upgrades).  
* **Section 5 — Re-Scan Credit / Shield Status Banner.**

## **Page 7: `/checkout` — Multi-Currency Checkout & Voucher Redemption**

Geo-detected INR (Cashfree/Razorpay UPI & Cards) and USD/Global (Stripe) checkout, clean toggle between **One-Time Pass** and **Opt-In Shadow Shield Monthly**, 30-day lowest prior price display on any discount, Voucher Code box, and passwordless Magic Link / Google OAuth.

## **Page 8: `/partners` — B2B2C Organizations (Career Centers, Accelerators, Consultancies, Law Firms)**

Multi-segment ROI value prop across India and U.S. buyers, interactive seat-volume estimator (100 / 500 / 1,000+ seats), downloadable sample anonymized PDF dossier, and 4-field Pilot Request Form.

## **Page 9: `/trust` & `/legal/*` — Zero-Knowledge Proof & Multi-Country Compliance Hub**

* `/trust`: Client-vs-Cloud architecture diagram, Chrome DevTools Network Tab verification guide, AWS Bedrock `data_retention_mode: none` proof, and Zero Data Monetization pledge.  
* `/legal/ccpa-certificate`: Public **Annual Dark-Pattern Self-Audit Compliance Certificate** (Rule 4, India E-Commerce Amendment Rules 2026, effective Jan 1, 2027\) \+ Grievance Officer contact (48-hr acknowledgement / 30-day resolution SLA).  
* `/legal/privacy`: DPDP & global privacy notice.  
* `/legal/terms`: Strict 18+ requirement, first-party self-audit restriction (FCRA exemption), and UPL non-legal-advice boundaries.

## **Page 10: `/tools/*` — Programmatic SEO Free Micro-Tool Hub (India \+ U.S. \+ Global)**

Three standalone, fast-loading, indexable micro-tools driving zero-CAC organic acquisition:

* `1. /tools/ai-recruiter-mirror` — Paste your LinkedIn bio/resume to see what an AI hiring system infers.  
* `2. /tools/consistency-checker` — Free LinkedIn vs. Resume / Bio date & title contradiction checker.  
* `3. /tools/ds160-checker` — Complete 5-Year DS-160 Social Media Handle Inventory & Platform Lookup.

# **6\. Technical Architecture & `opticv1` Refactor Plan**

## **6.1 Closing Every Gap Found in the `opticv1` Repository Audit**

| opticv1 Audit Finding | Phase-1 v2.0 Production Fix |
| :---- | :---- |
| **Missing `/api/scan` & `/api/archive-analyze`** | Implement versioned `/api/v1/*` App Router endpoints with Zod v4 validation, Upstash Redis rate limiting, and AWS Bedrock ZDR. |
| **Dual incompatible schemas in `lib/schema.ts`** | Unify into one canonical `InferenceReportSchema` supporting all 4 Context Lenses, `intendedSignal`, `inferredSummary`, 4 structured `categoryScores`, `evidenceCards`, `hygieneChecklist`, and `signalUpgrades`. |
| **2,150-line `quick-scan-form.tsx` God Component** | Decompose into modular route pages (`/start`, `/audit/instant`, `/audit/export-guide`, `/audit/deep-scan`, `/report/[scanId]`) and hooks (`useArchiveWorker`, `useLocalRedactor`, `useScanStream`, `usePdfReport`). |
| **Main-thread ZIP freezing & private JSZip `_data`** | Move `archive-extractor.ts` into a Web Worker (`workers/archive-parser.worker.ts`) with standard streaming decompression, 500 MB / 5,000-file caps, and modular parsers for Instagram, X, LinkedIn, and Reddit. |
| **Fake 900ms timers & hardcoded `-4/-12/-8/+6` offsets** | Replace with real Web Worker progress \+ SSE backend streaming; eliminate all fabricated score offsets and static boilerplate repair items. |
| **8 Production CVEs (`next`, `zod`, `dompurify`/`jspdf`)** | Patch all vulnerable dependencies in Week 1 and gate CI with `npm audit --omit=dev`. |
| **Local Ollama (`127.0.0.1:11434`)** | Replace with `@aws-sdk/client-bedrock-runtime` in a Bedrock Project locked to `data_retention_mode: none` via AWS Organizations SCP. |

## **6.2 Minimal-Footprint Data & API Architecture**

1. **Database (Supabase Postgres \+ Upstash Redis):** Stores **only** `users` (email, 18+ affirmation timestamp, country/region, consent version), `passes_and_subscriptions` (tier, billing mode, remaining re-scan credits, voucher ID), `partners` (B2B2C voucher batches), and `reminders` (auto-purged after firing). **Zero raw social posts, zero ZIP archives, and zero unredacted reports are stored in the database or written to application logs.**  
2. **Core API Endpoints:**  
   * `POST /api/v1/public-check`: Logged-out HTTP visibility check \+ open-web handle/residue search (no LinkedIn scraping).  
   * `POST /api/v1/consistency-scan`: Deterministic date-overlap math \+ Bedrock Haiku 5.5 semantic title/narrative alignment across Resume/Bio/DS-160 and LinkedIn.  
   * `POST /api/v1/deep-analyze`: Accepts capped payload (\<= 150 KB redacted snippets \+ `lens` \+ `intendedSignal` \+ `region`). Streams SSE progress while calling AWS Bedrock ZDR (`Claude Haiku 5.5` batch triage \-\> `Claude Sonnet 5.5` multi-lens inference & cultural calibration). Uses strict XML delimiters and system-level prompt-injection guards.  
   * `POST /api/v1/checkout` & `/api/v1/webhooks/{cashfree,stripe}`: Dual-currency INR/USD payments, opt-in subscriptions, and B2B2C voucher redemption.  
   * `POST /api/v1/reminders`: 48h/72h export-expiry alerts.

# **7\. Multi-Lens AI Rubric, Cultural Calibration & Compliance Guardrails**

## **7.1 Modular Context-Lens Prompt Architecture**

Each scan combines a **Shared Core Inference Engine** (narrative coherence, timeline consistency, PII/residue exposure, prompt-injection defense) with a **Lens-Specific Evaluation Module**:

1. **Recruiter & Career Module:** Evaluates ATS/recruiter red flags (discriminatory speech, confidential leaks, employer disparagement, timeline mismatches) *and* positive visibility gaps (vague positioning, missing proof of impact) so candidates never get penalized for being invisible.  
2. **Founder & Credibility Module:** Evaluates investor/buyer perception—positioning clarity, proof-of-execution evidence vs. hype variance, bio/exit consistency, and contentious threads that distract during diligence.  
3. **Visa & Global Mobility Module:** Evaluates 5-year handle completeness, petition/DS-160 fact contradictions, unauthorized work/nonimmigrant intent signals, and sensitive-domain flags—strictly prohibiting mass-deletion recommendations.  
4. **General Digital Shadow Module:** Evaluates exposed personal identifiers, social-engineering/scam attack surfaces, forgotten accounts, and unintended algorithmic persona inferences.  
5. **Multi-Country Cultural Calibration Layer:** Explicitly calibrated for **India (Hinglish, IPL/cricket banter, Bollywood, college memes, benign domestic commentary)** as well as **U.S./UK/Global internet idioms and sarcasm**, marking benign cultural expression clearly as `Keep / Safe`.

## **7.2 Non-Negotiable Legal & Safety Guardrails**

* **U.S. UPL Boundary:** System prompts and output validators strictly prohibit predicting visa approval odds, advising users to omit handles on DS-160, advising on legal waivers, or drafting legal filings. Severe legal/immigration flags display a calm referral to a licensed attorney.  
* **U.S. FCRA Boundary:** Product copy, Terms of Service, and architecture enforce strict first-party ownership—Optic never sells, shares, or furnishes reports to employers, landlords, lenders, or VCs.  
* **India CCPA Rule 4 Boundary (Effective Jan 1, 2027):** Zero confirm-shaming, zero fake urgency timers, zero pre-checked upsells, 1-click subscription cancellation, and mandatory 30-day prior-price display on any promotional discount.

# **8\. 6-Week Multi-Country Build-to-Launch Plan**

|  Week Engineering & Product Focus Compliance & Multi-Country GTM Milestones Week 1: Foundation & Security Patch all 8 CVEs (`next`, `zod`, `jspdf`); unify `lib/schema.ts` for all 4 Context Lenses; lock AWS Bedrock ZDR (`data_retention_mode: none`) SCP; provision Supabase minimal schema & Upstash rate limits. Build multi-lens evaluation rubric \+ 100-item cultural/Hinglish/U.S. sarcasm \+ UPL QA benchmark dataset. Week 2: Instant Mirror & Onboarding Build `/start` (4 Lenses \+ Intended Signal \+ 18+ gate), `/audit/instant`, `/api/v1/public-check`, and `/api/v1/consistency-scan` with shareable anonymized Before/After Mirror Cards. Publish `/legal/ccpa-certificate` (Rule 4 self-audit) & Grievance Officer SLA ahead of Jan 1, 2027\. Week 3: Web Worker Parser & Privacy Drawer Move `archive-extractor.ts` into Web Worker (500 MB cap); add X, LinkedIn, and Reddit parsers alongside Instagram; build local PII redactor \+ "Inspect Outbound Payload" drawer. Start outreach to pilot B2B2C partners across India (study-abroad consultancies, placement cells) and U.S. (accelerators, career coaches, immigration practices). Week 4: Deep Inference Streaming & Dual-Track Report Build `/api/v1/deep-analyze` (SSE \+ Bedrock Haiku/Sonnet), `/audit/export-guide`, `/audit/deep-scan`, and `/report/[scanId]` (Intention-vs-Inference Mirror, Risk Hygiene \+ Signal Strengthening checklists, `jsPDF` export). Run 40-prompt adversarial red-team audit (prompt injection, UPL leakage, Hinglish/U.S. slang false positives). Week 5: Multi-Currency Payments, Vouchers & SEO Hub Wire Cashfree/Razorpay (INR) \+ Stripe (USD/Global) one-time passes & opt-in Shadow Shield subscriptions \+ voucher codes; launch `/checkout`, `/partners`, `/trust`, and 3 SEO tools (`/tools/*`). Onboard 15–20 beta testers across India & U.S. (founders, job seekers, F-1/H-1B applicants) using real profiles and archives. Week 6: Global Launch & Pilot Rollout Playwright E2E suite, mobile/Lighthouse audit, zero-PII log verification, and production deploy. Launch globally on Product Hunt, X, LinkedIn (viral Before/After Mirror hook) \+ targeted Reddit communities; activate first 5+ B2B2C voucher pilots across India & U.S.  | Engineering & Product Focus | Compliance & GTM Milestones |
| :---- | :---- | :---- |
| **Week 1: Foundation & Security** | Patch all 8 CVEs (`next`, `zod`, `jspdf`); unify `lib/schema.ts`; set up AWS Bedrock ZDR (`data_retention_mode: none`) IAM SCPs, Supabase minimal schema, and Upstash rate limits. | Draft UPL-safe prompt rubric & Hinglish test dataset (50 benign \+ 50 risk samples). |
| **Week 2: Core Backend & Stage-1 Instant Audit** | Build `/api/v1/public-check` and `/api/v1/consistency-scan`; build `/start` (18+ gate) and `/audit/instant` (5-year handle inventory \+ consistency matcher). | Publish `/legal/ccpa-certificate` (Rule 4 self-audit) & Grievance Officer details ahead of Jan 1, 2027\. |
| **Week 3: Web Worker Parser & Local Privacy Layer** | Refactor `archive-extractor.ts` into Web Worker with 500 MB caps; add X, LinkedIn, and Reddit parsers alongside Instagram; build local PII redactor \+ "Inspect Outbound Payload" drawer. | Begin outreach to 15 Indian study-abroad consultancies & 5 U.S. immigration attorneys for pilot feedback. |
| **Week 4: Deep Scan Streaming, Dashboard & PDF** | Implement `/api/v1/deep-analyze` (SSE \+ Bedrock Haiku/Sonnet hybrid); build `/audit/export-guide`, `/audit/deep-scan`, and `/report/[scanId]` with dynamic checklists and `jsPDF` export. | Run internal QA \+ UPL red-team audit (verify 0% legal-advice leakage across 30 adversarial prompts). |
| **Week 5: Payments, Vouchers & SEO Micro-Tools** | Integrate Cashfree/Razorpay (INR) \+ Stripe (USD) \+ partner voucher redemption; build `/checkout`, `/partners`, `/trust`, and `/tools/ds160-checker` SEO pages; wire 48h/72h expiry reminders. | Onboard 10 beta F-1/H-1B testers (run real exports through Optic, calibrate Hinglish false positives). |
| **Week 6: Launch & Pilot Rollout** | Final Playwright E2E suite, Lighthouse/mobile audit, zero-PII log verification, and production deploy. | Launch free DS-160 tool on `r/USVisaIndians`, `r/f1visa`, and LinkedIn; activate first 3–5 Indian consultancy voucher pilots (100+ seats each). |

