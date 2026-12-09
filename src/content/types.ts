/**
 * Shared content shapes for the marketing site.
 * Plain data only: no JSX, no markdown. A phrase that must be a link is a `Link`.
 */
import type { ContextLens } from "@/lib/schemas/report";

/** URL-facing lens ids. `privacy` maps to the schema's `shadow` lens. */
export type LensId = "career" | "founder" | "visa" | "privacy";

export interface Link {
  text: string;
  href: string;
}

export interface PageMeta {
  /** ≤ 60 characters. */
  title: string;
  /** ≤ 155 characters. */
  description: string;
  path: string;
}

export interface SectionIntro {
  eyebrow?: string;
  title: string;
  body?: string;
}

export interface Item {
  title: string;
  body: string;
}

export interface LinkedItem extends Item {
  link: Link;
}

export interface Step {
  index: string;
  title: string;
  body: string;
  meta?: string;
}

export type Tone = "amber" | "sage" | "neutral";

export interface Finding {
  label: string;
  detail: string;
  tone: Tone;
}

/** Mirrors FindingVerdictSchema in src/lib/schemas/report.ts. */
export type VerdictKey =
  | "keep"
  | "strengthen"
  | "fix"
  | "context"
  | "review"
  | "escalate";

export interface SampleCard {
  lens: LensId;
  lensLabel: string;
  verdict: VerdictKey;
  verdictLabel: string;
  title: string;
  body: string;
  source: string;
}

export interface CtaBlock {
  title: string;
  body?: string;
  primary: Link;
  secondary?: Link;
}

export interface Hero {
  eyebrow: string;
  title: string;
  body: string;
  primary: Link;
  secondary?: Link;
  trust?: string[];
  /** Small line under the hero actions, e.g. the Hermes plugin teaser. */
  hermesNote?: Link;
}

/* ── Lens pages ─────────────────────────────────────────────────────────── */

/** Shared section labels live in `lensLabels` (lenses.ts). */
export interface LensSample {
  sources: string;
  intent: string;
  /** Lens-specific, e.g. "What a recruiter may notice". */
  findingsLabel: string;
  findings: Finding[];
  focus: string;
}

export interface LensSource {
  name: string;
  detail: string;
}

export interface LensPage {
  id: LensId;
  /** Value used by the report/waitlist schemas. */
  schemaId: ContextLens;
  href: string;
  meta: PageMeta;
  name: string;
  /** Who reads you through this lens, e.g. "a recruiter". */
  reviewer: string;
  /** One line for the Home lenses teaser. */
  teaser: string;
  hero: SectionIntro;
  audience: string[];
  moment: string;
  notices: { title: string; items: Item[] };
  sample: LensSample;
  sources: { body: string; items: LensSource[] };
  boundary: Item;
  cta: CtaBlock;
}

export interface FaqItem {
  question: string;
  answer: string;
  link?: Link;
}

/* ── Site chrome ────────────────────────────────────────────────────────── */

export interface NavItem {
  text: string;
  href: string;
  children?: Link[];
}

export interface FooterGroup {
  title: string;
  links: Link[];
}
