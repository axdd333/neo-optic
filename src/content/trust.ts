import { contact, cta, ctaNotes, pageMeta } from "./site";
import type { CtaBlock, Item, Link, SectionIntro } from "./types";

export const trust = {
  meta: pageMeta.trust,

  hero: {
    eyebrow: "Trust",
    title: "Your footprint is personal. We treat it that way.",
    body: "Plain answers to the questions we'd ask, too.",
  } satisfies SectionIntro,

  flow: {
    intro: {
      eyebrow: "What stays with you",
      title: "You stay in control of what's shared",
    } satisfies SectionIntro,
    staysWithYou: {
      title: "Stays on your device",
      items: [
        "The archive files you download",
        "Your private messages",
        "The real names behind hidden details",
        "Your finished report",
      ],
    },
    shared: {
      title: "Shared only with your OK",
      items: ["A short excerpt, with names hidden, that you read and approve first"],
      note: "It's reviewed once and not kept.",
    },
  },

  promises: {
    intro: {
      eyebrow: "Our promises",
      title: "What we'll never do",
    } satisfies SectionIntro,
    items: [
      { title: "Sell your data", body: "Not your email, your report, or anything learned from them." },
      { title: "Train AI on your content", body: "Your content never trains any model." },
      { title: "Report you to anyone", body: "No reports go to employers, investors, schools or governments." },
      { title: "Ask for your passwords", body: "You download your own data. We never log in as you." },
      { title: "Let anyone screen you", body: "Optic is for reviewing yourself. Our terms forbid using it on someone else." },
    ] satisfies Item[],
  },

  keep: {
    intro: {
      eyebrow: "What we keep",
      title: "As little as we can",
      body: "Your email, plus a few optional preferences you choose to share, like your lens and region. Just enough to let you in and keep in touch.",
    } satisfies SectionIntro,
    link: { text: "Read the full privacy notice", href: "/legal/privacy" } satisfies Link,
  },

  contact: {
    title: "Questions, or something to report?",
    body: "We read everything. Security issues are welcome privately, first.",
    channels: [
      { label: "Privacy", link: { text: contact.privacy, href: `mailto:${contact.privacy}` } },
      { label: "Security", link: { text: contact.security, href: `mailto:${contact.security}` } },
      { label: "Grievances", link: { text: "Grievance contact", href: "/legal/ccpa-certificate#grievance" } },
    ] satisfies Array<{ label: string; link: Link }>,
  },

  cta: {
    title: "Private by design. Join when you're ready.",
    body: ctaNotes.join,
    primary: cta.join,
    secondary: cta.howItWorks,
  } satisfies CtaBlock,
} as const;
