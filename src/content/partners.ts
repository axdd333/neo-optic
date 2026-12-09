import { cta, ctaNotes, pageMeta } from "./site";
import type { CtaBlock, Item, SectionIntro, Step } from "./types";

export const partners = {
  meta: pageMeta.partners,

  hero: {
    eyebrow: "For organizations",
    title: "Help your people see how they're read.",
    body: "Offer students, founders or clients a private footprint self-audit they run themselves.",
    primary: cta.pilot,
  },

  segments: {
    intro: {
      eyebrow: "Who it's for",
      title: "Built for people who advise others",
    } satisfies SectionIntro,
    items: [
      {
        title: "Career centers and placement cells",
        body: "Resumes get reviewed. Public footprints get read, and rarely reviewed.",
      },
      {
        title: "Accelerators",
        body: "Founders tighten their story before diligence.",
      },
      {
        title: "Study-abroad consultancies",
        body: "Applicants organize their handles and check them against their application.",
      },
      {
        title: "Advising practices",
        body: "Clients arrive organized. Optic supports your advice, never replaces it.",
      },
    ] satisfies Item[],
  },

  fit: {
    intro: {
      eyebrow: "Why it fits",
      title: "Private for them. Simple for you.",
      body: "You offer the tool, not the oversight. Your people review themselves, privately, and you never see their accounts or reports.",
    } satisfies SectionIntro,
  },

  pilot: {
    intro: {
      eyebrow: "Pilots",
      title: "How a pilot works",
    } satisfies SectionIntro,
    steps: [
      { index: "01", title: "Tell us about your group", body: "Who they are and what they're preparing for." },
      { index: "02", title: "Agree the scope", body: "Group size, lenses and timing, set together for each pilot." },
      { index: "03", title: "Receive voucher codes", body: "Single-use codes to share as you like." },
      { index: "04", title: "Members audit privately", body: "Each person redeems a code and runs their own audit." },
      { index: "05", title: "Review together", body: "We decide together whether to continue." },
    ] satisfies Step[],
  },

  terms: {
    get: {
      title: "What you get",
      items: [
        "Single-use voucher codes for your group",
        "How many codes have been redeemed",
        "A short briefing for your advisors",
        "Help from our team throughout the pilot",
      ],
    },
    dontGet: {
      title: "What you don't get",
      items: [
        "Anyone's files, report or findings",
        "Who redeemed a code, or what they found",
        "Any way to run Optic on someone else",
      ],
      note: "If someone wants to share their report with you, that's their choice.",
    },
  },

  cta: {
    title: "Request a pilot.",
    body: ctaNotes.pilot,
    primary: cta.pilot,
    secondary: cta.trust,
  } satisfies CtaBlock,

  /** Anchor id the pilot form should use, matching cta.pilot. */
  formAnchor: "pilot",
} as const;
