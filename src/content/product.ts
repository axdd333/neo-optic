import { cta, ctaNotes, pageMeta } from "./site";
import type { CtaBlock, Item, SectionIntro, VerdictKey } from "./types";

export interface ProductStage {
  index: string;
  id: "public-check" | "exports" | "deep-scan";
  eyebrow: string;
  title: string;
  body: string;
  details: string[];
  meta: string;
}

export const product = {
  meta: pageMeta.product,

  hero: {
    eyebrow: "How it works",
    title: "Gentle, private, and at your pace.",
    body: "Start with a quick look at what's public. Go deeper only if you want to.",
  } satisfies SectionIntro,

  setup: {
    eyebrow: "First",
    title: "Pick a lens. Say what you mean.",
    body: "Choose who's reading, then write one line about how you'd like to come across. Optic measures everything against it.",
    example: "“A focused AI systems engineer.”",
  },

  stages: [
    {
      index: "01",
      id: "public-check",
      eyebrow: "A quick look",
      title: "Start with what's already public",
      body: "A first reading in a few minutes, free, with no account.",
      details: [
        "List your handles, or paste your bio or resume.",
        "Optic finds forgotten profiles and details that don't line up.",
      ],
      meta: "Free · No account",
    },
    {
      index: "02",
      id: "exports",
      eyebrow: "Your own data",
      title: "Bring your history, if you like",
      body: "Most platforms let you download everything you've posted. We'll walk you through it.",
      details: [
        "Simple guides for LinkedIn, X, Reddit and Instagram.",
        "You download it yourself. Optic never asks for passwords.",
      ],
      meta: "Optional",
    },
    {
      index: "03",
      id: "deep-scan",
      eyebrow: "A deeper look",
      title: "Reviewed privately, on your device",
      body: "Your files stay with you. You decide what's shared.",
      details: [
        "Private messages are set aside, and names are hidden.",
        "You read the short excerpt first. Nothing is shared until you say so.",
      ],
      meta: "Your files stay with you",
    },
  ] satisfies ProductStage[],

  report: {
    intro: {
      eyebrow: "What you get",
      title: "A clear picture, and a calm plan",
    } satisfies SectionIntro,
    parts: [
      {
        title: "The mirror",
        body: "How you mean to come across, next to how a reviewer is likely to read you.",
      },
      {
        title: "The evidence",
        body: "Every finding shows where it came from and why it might stand out, with notes on cultural context.",
      },
      {
        title: "A plan in two parts",
        body: "What to fix or review, and what to add or rewrite so your strengths are easier to see.",
      },
      {
        title: "Yours to keep",
        body: "Save it as a PDF. Clear it from your browser whenever you like.",
      },
    ] satisfies Item[],
    verdicts: {
      title: "Every finding gets a gentle verdict",
      body: "None of them is “delete everything.”",
      items: [
        { key: "keep", label: "Keep", body: "Fine as it is, including harmless cultural context." },
        { key: "strengthen", label: "Strengthen", body: "Rewrite or pin it so your signal is clearer." },
        { key: "fix", label: "Fix a fact", body: "Correct a date, title or name that doesn't match." },
        { key: "context", label: "Prepare context", body: "Leave it, and have a simple explanation ready." },
        { key: "review", label: "Review gradually", body: "Consider archiving it, one step at a time." },
        { key: "escalate", label: "Talk to a professional", body: "For serious legal or immigration questions." },
      ] satisfies Array<{ key: VerdictKey; label: string; body: string }>,
    },
  },

  doesNot: {
    intro: {
      eyebrow: "By design",
      title: "What Optic won't do",
    } satisfies SectionIntro,
    items: [
      { title: "Look up other people", body: "Optic is for reviewing yourself. Checking anyone else is against our terms." },
      { title: "Give legal or immigration advice", body: "It won't tell you what to disclose or predict an outcome." },
      { title: "Wipe your history", body: "Sudden mass deletion can raise more questions than it answers." },
      { title: "Touch your accounts", body: "No passwords, no logins, no posting. Every change is yours to make." },
    ] satisfies Item[],
  },

  cta: {
    title: "Be among the first to try it.",
    body: ctaNotes.join,
    primary: cta.join,
    secondary: cta.trust,
  } satisfies CtaBlock,
} as const;
