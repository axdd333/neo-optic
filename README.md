<div align="center">
  <img src="docs/assets/hero.svg" alt="Optic — Personal Inference Intelligence" width="100%" />

  <br /><br />

  <p>
    <img src="https://img.shields.io/badge/Next.js-16_App_Router-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
    <img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript Strict" />
    <img src="https://img.shields.io/badge/Drizzle_ORM-PostgreSQL-C5F74F?style=for-the-badge&logo=drizzle&logoColor=black" alt="Drizzle ORM" />
    <img src="https://img.shields.io/badge/Zod-v4_Schemas-3E67B1?style=for-the-badge&logo=zod&logoColor=white" alt="Zod v4" />
    <img src="https://img.shields.io/badge/AWS_Bedrock-ZDR_None-232F3E?style=for-the-badge&logo=amazonaws&logoColor=white" alt="AWS Bedrock ZDR" />
  </p>

  <p>
    <a href="#-core-capabilities"><strong>⚡ Capabilities</strong></a> ·
    <a href="#-intention-vs-inference-mirror"><strong>🪞 The Mirror</strong></a> ·
    <a href="#-hybrid-zero-knowledge-architecture"><strong>🏗️ Architecture</strong></a> ·
    <a href="#-technical-deep-dive"><strong>⚙️ Stack &amp; DB</strong></a> ·
    <a href="#-quick-start"><strong>🚀 Quick Start</strong></a> ·
    <a href="#-documentation-hub"><strong>📚 Docs Hub</strong></a>
  </p>
</div>

---

> **📌 Workspace Status:** Clean, minimal **Phase-1 foundation** (Next.js 16, strict TypeScript, Drizzle PostgreSQL schema, canonical Zod v4 contracts, and `/api/v1/health`). Full product routes, Web Workers, AWS Bedrock ZDR streaming, and payment webhooks are blueprinted in [`docs/prd-phase-1.md`](docs/prd-phase-1.md) and [`docs/system-architecture.md`](docs/system-architecture.md).

---

## ⚡ Core Capabilities

<div align="center">
  <img src="docs/assets/bento-features.svg" alt="Optic Phase-1 Core Capabilities Bento Grid" width="100%" />
</div>

---

## 🪞 Intention vs. Inference Mirror

AI has made behavioral inference virtually free. Recruiters, ATS pipelines, investors, and consular systems run inference on fragmented public traces—and often draw conclusions very different from what you intend.

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🧠 What You Think You Project</h3>
      <ul>
        <li><em>"I am an ambitious, technical founder."</em></li>
        <li><em>"I am a strong senior systems engineer."</em></li>
        <li><em>"My 5-year social history is clean and consistent."</em></li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🤖 What Systems Actually Infer</h3>
      <ul>
        <li><em>"Unclear positioning, high variance, thin proof of execution."</em></li>
        <li><em>"Mismatched resume/LinkedIn dates, possible credibility risk."</em></li>
        <li><em>"Forgotten handles, Hinglish/slang misreads, or invisible footprint."</em></li>
      </ul>
    </td>
  </tr>
</table>

<details>
  <summary><strong>📊 Why Existing Categories Fail (Click to compare)</strong></summary>
  <br />

| Category | Examples | Why It Misses the Job |
| :--- | :--- | :--- |
| **Broker Removal** | DeleteMe, Aura | Only suppress data brokers; often require U.S. SSNs. |
| **Bulk Deletion** | Redact.dev | Wipes history indiscriminately — 47% of employers penalize "invisible" candidates, and sudden wipes can trigger visa obstruction flags. |
| **Personal Branding** | Ghostwriting tools | Only help write new posts; ignore existing contradictions and residue. |
| **Institutional Screeners** | Ferretly, Fama, Kroll | Serve employers and institutions to score you — not you. |
| **Optic** | **Personal Inference Intelligence** | **First-party, zero-knowledge self-audit** with an evidence-based **Signal Repair Plan**. |

</details>

---

## 🏗️ Hybrid Zero-Knowledge Architecture

Optic flips the typical AI SaaS architecture with **"Heavy Browser, Thin Stateless Cloud"**: 90% of the heavy lifting runs inside the user's browser Web Worker, and raw social archives **never leave the device**.

```mermaid
flowchart LR
    subgraph Browser["USER BROWSER (Zero-Knowledge Sandbox)"]
        direction TB
        UI["Next.js React UI + IndexedDB"]
        Worker["Web Worker (archive-parser.worker.ts)\n• 500 MB / 5,000-file cap\n• Drops DMs & raw video locally\n• PII Scrubber -> [SELF], [PERSON_N]\n• Inspect Outbound Payload Drawer"]
        PDF["Client-Side jsPDF Dossier"]
        UI --> Worker
        UI --> PDF
    end

    subgraph Cloud["STATELESS API LAYER (Next.js /api/v1/*)"]
        direction TB
        GW["Security Headers + Turnstile + Upstash Rate Limit"]
        Routes["/public-check | /consistency-scan | /deep-analyze (SSE)"]
        GW --> Routes
    end

    subgraph Infra["MINIMAL CLOUD INFRASTRUCTURE"]
        direction TB
        DB[("Supabase PostgreSQL + Auth\nMetadata & Entitlements ONLY\nZero raw posts or archives")]
        AI["AWS Bedrock (ZDR Locked)\ndata_retention_mode: none\nHaiku 5.5 Triage + Sonnet 5.5 Deep"]
    end

    Worker -->|"TLS 1.3 • Redacted Snippets <= 150 KB"| GW
    Routes -->|"Drizzle ORM"| DB
    Routes -->|"Ephemeral SSE"| AI
```

<details>
  <summary><strong>🔄 3-Stage Progressive Ingestion & Request Lifecycle (Click to expand)</strong></summary>
  <br />

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Browser as Browser + Web Worker
    participant API as Next.js /api/v1/*
    participant DB as Supabase Postgres
    participant Bedrock as AWS Bedrock (ZDR: none)

    Note over User,API: Stage 1 — Free Instant Mirror (< 3 mins, Zero Login)
    User->>Browser: Select Lens + 18+ Gate + Handles/Docs
    Browser->>API: POST /api/v1/public-check & /consistency-scan
    API-->>Browser: Before/After Mirror + Top 2 Evidence Cards

    Note over User,Browser: Stage 2 — Guided Async Export (IG, X, LinkedIn, Reddit)
    User->>Browser: Request JSON Export (+ Optional 48h/72h Expiry Reminder)

    Note over User,Bedrock: Stage 3 — Zero-Knowledge Deep Archive Scan
    User->>Browser: Drop .zip Archive (<= 500 MB)
    Browser->>Browser: Strip DMs/Video + Redact PII ([PERSON_N])
    User->>Browser: Verify in "Inspect Outbound Payload" Drawer
    Browser->>API: POST /api/v1/deep-analyze (<= 150 KB Redacted SSE)
    API->>DB: Atomic credit decrement (WHERE remaining_deep_scans > 0)
    API->>Bedrock: Haiku 5.5 Triage -> Sonnet 5.5 Multi-Lens Reasoning
    Bedrock-->>API: Structured InferenceReportSchema JSON
    API-->>Browser: Stream SSE -> Re-hydrate locally + jsPDF Dossier
```

</details>

---

## ⚙️ Technical Deep-Dive

<details>
  <summary><strong>📦 Phase-1 Tech Stack Matrix</strong></summary>
  <br />

| Layer | Technology | Role in Optic |
| :--- | :--- | :--- |
| **Framework & API** | Next.js 16 (App Router) + TypeScript (Strict) | Unified UI, SSR/SSG micro-tools, and `/api/v1/*` SSE routes |
| **Database & Auth** | Supabase (PostgreSQL + Auth) | ACID entitlements/vouchers + Passwordless Magic Link / Google OAuth |
| **ORM** | Drizzle ORM (`postgres`) | ~7 KB serverless-ready SQL layer with zero cold-start overhead |
| **Validation** | Zod v4 | Single canonical `InferenceReportSchema` shared across UI, Worker & API |
| **Rate Limit & Bot Guard** | Upstash Redis + Cloudflare Turnstile | Sliding-window IP/user limits protecting free & paid AI endpoints |
| **AI Inference (ZDR)** | AWS Bedrock (`Claude Haiku 5.5` + `Sonnet 5.5`) | Enforced `data_retention_mode: none` via AWS Organizations SCP |
| **Payments** | Cashfree / Razorpay (INR) + Stripe (USD) | Dual-currency One-Time Passes, Opt-In Shadow Shield, B2B2C Vouchers |
| **Client Archive Engine** | Web Worker + `fflate`/`jszip` + IndexedDB + `jsPDF` | 100% local archive parsing, PII redaction, and PDF dossier generation |

</details>

<details>
  <summary><strong>🗄️ Data-Minimization PostgreSQL Schema (7 Tables — Zero Raw Posts)</strong></summary>
  <br />

Implemented in [`src/server/db/schema.ts`](src/server/db/schema.ts):

| Table | Responsibility |
| :--- | :--- |
| `users` | Extends `auth.users` with `country_code`, `age_18_affirmed_at`, and `consent_version` |
| `partners` | B2B2C career centers, accelerators, study-abroad consultancies, and law firms |
| `voucher_codes` | Single-use partner codes with atomic `FOR UPDATE` redemption locking |
| `entitlements` | One-time passes, opt-in subscriptions, and remaining scan/re-scan credits |
| `audit_metadata` | Operational telemetry only (`scan_stage`, `context_lens`, tokens, latency) |
| `export_reminders` | 48h/72h export-expiry alerts (auto-purged after sending) |
| `payment_webhook_events` | Idempotency guard against duplicate Cashfree/Stripe webhook deliveries |

</details>

<details>
  <summary><strong>📁 Current Repository Structure</strong></summary>
  <br />

```text
optic/
├── docs/
│   ├── assets/                      # Pure vector SVGs (Hero, Bento, Terminal)
│   ├── prd-phase-1.md               # Phase-1 MVP PRD, User Flow & 10-Route Blueprint
│   └── system-architecture.md       # Tech Stack, DB Schema & Scaling Blueprint
├── src/
│   ├── app/
│   │   ├── api/v1/health/route.ts   # Health check endpoint
│   │   ├── globals.css              # Tailwind CSS v4 entry
│   │   ├── layout.tsx               # Root layout
│   │   └── page.tsx                 # Minimal root page
│   ├── lib/schemas/
│   │   ├── api-contracts.ts         # Zod v4 API request/response contracts
│   │   └── report.ts                # Canonical InferenceReportSchema
│   └── server/db/
│       ├── index.ts                 # Server-only Drizzle client (Transaction Pooler)
│       └── schema.ts                # PostgreSQL schema (7 tables)
├── drizzle.config.ts
├── next.config.ts                   # Strict security headers
└── .env.example
```

</details>

---

## 🚀 Quick Start

<div align="center">
  <img src="docs/assets/terminal-quickstart.svg" alt="Optic Terminal Quickstart" width="100%" />
</div>

<br />

```bash
# Install dependencies & configure local environment
npm install
cp .env.example .env.local

# Run development server
npm run dev

# Verification & schema push
npm run typecheck
npm run lint
npm run build
npm run db:push
```

---

## 📚 Documentation Hub

| Document | Focus | Link |
| :--- | :--- | :--- |
| **Product Requirements (PRD v2.0)** | Category vision, 4 Context Lenses, 6-state UX flow, 10-route blueprint & 6-week plan | [`docs/prd-phase-1.md`](docs/prd-phase-1.md) |
| **System Architecture Blueprint** | Heavy-browser/thin-cloud design, tech stack, Drizzle DB schema, security & scaling | [`docs/system-architecture.md`](docs/system-architecture.md) |
| **Canonical Report Schema** | Unified Zod v4 `InferenceReportSchema` & verdicts | [`src/lib/schemas/report.ts`](src/lib/schemas/report.ts) |
| **Database Schema** | Drizzle ORM PostgreSQL definitions (7 minimal tables) | [`src/server/db/schema.ts`](src/server/db/schema.ts) |

---

## 🛡️ Compliance & Guardrails

> **⚠️ Legal & Safety Boundary:** Optic is strictly a **first-party informational self-audit tool for adults (18+)**. It is not a background-check Consumer Reporting Agency (CRA) and does not provide legal or immigration advice.

- **Strict 18+ Boundary:** Hard-gated at entry to comply with India DPDP Act Rules 10–11 and U.S. COPPA.
- **U.S. FCRA Exemption:** Never sells, shares, or furnishes reports to employers, landlords, lenders, or investors.
- **U.S. UPL Guardrails:** System prompts and output validators prohibit predicting visa approval odds, advising DS-160 omissions, or drafting legal filings.
- **India CCPA Rule 4 (2026/2027):** Zero dark patterns, zero pre-checked upsells, 1-click cancellation, and 30-day prior-price transparency.

---

<div align="center">
  <sub>Optic • Personal Inference Intelligence • Built with verifiable privacy</sub>
</div>
