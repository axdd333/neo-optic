import { contact, cta, pageMeta } from "./site";
import type { CtaBlock, Item, Link, SectionIntro } from "./types";

export const company = {
  meta: pageMeta.company,

  hero: {
    eyebrow: "About Optic",
    title: "Built for the person being read.",
    body: "Optic helps you see your public footprint the way a stranger might, then calmly decide what to change.",
  } satisfies SectionIntro,

  why: {
    eyebrow: "Why we exist",
    title: "The gap between intention and inference",
    paragraphs: [
      "Many decisions now start with someone looking you up. They see fragments: an old thread, a stale bio. You know the context. They don't.",
      "Most tools serve the reviewers, or offer to delete everything. Neither shows you how you come across.",
      "We built Optic so you can see your footprint as a stranger might, privately, and calmly decide what to change. It starts as a plugin for Hermes Agent, then grows into the full platform.",
    ],
  },

  principles: {
    intro: { eyebrow: "Principles", title: "How we build" } satisfies SectionIntro,
    items: [
      {
        title: "Your data stays yours",
        body: "You see and approve anything that's shared. We keep as little as we can.",
      },
      {
        title: "Evidence, not verdicts",
        body: "Every finding shows its source and reasoning. We won't predict what anyone decides about you.",
      },
      {
        title: "Context matters",
        body: "Slang and humor aren't red flags. We'd rather tell you to keep something than scare you into deleting it.",
      },
      {
        title: "No tricks",
        body: "No fake urgency, pre-checked boxes or hard-to-cancel plans.",
      },
    ] satisfies Item[],
  },

  contact: {
    intro: { eyebrow: "Contact", title: "How to reach us" } satisfies SectionIntro,
    channels: [
      { label: "General questions", link: { text: contact.general, href: `mailto:${contact.general}` } },
      { label: "Privacy requests", link: { text: contact.privacy, href: `mailto:${contact.privacy}` } },
      { label: "Security reports", link: { text: contact.security, href: `mailto:${contact.security}` } },
      { label: "Organizations", link: { text: "Request a pilot", href: "/partners#pilot" } },
    ] satisfies Array<{ label: string; link: Link }>,
  },

  cta: {
    title: "See how you come across.",
    primary: cta.join,
    secondary: cta.howItWorks,
  } satisfies CtaBlock,
} as const;
