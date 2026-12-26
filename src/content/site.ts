import type { FooterGroup, Link, NavItem, PageMeta } from "./types";

export const siteName = "Optic";

/** One shared inbox: hello@ is the only address confirmed to be read. */
export const contact = {
  general: "hello@tryoptic.cc",
  privacy: "hello@tryoptic.cc",
  security: "hello@tryoptic.cc",
} as const;

/* ── Global CTAs ────────────────────────────────────────────────────────── */

export const cta = {
  join: { text: "Join the waitlist", href: "/#join" },
  pilot: { text: "Request a pilot", href: "/partners#pilot" },
  howItWorks: { text: "See how it works", href: "/product" },
  hermes: { text: "About Optic for Hermes", href: "/hermes" },
  trust: { text: "How we treat your data", href: "/trust" },
} satisfies Record<string, Link>;

/** Short reassurance lines that sit under CTAs. */
export const ctaNotes = {
  join: "Joining is free. Adults 18+. No spam, ever.",
  pilot: "We'll get back to you within a few days.",
} as const;

/* ── Navigation ─────────────────────────────────────────────────────────── */

export const nav: NavItem[] = [
  { text: "How it works", href: "/product" },
  {
    text: "Lenses",
    href: "/lenses/career",
    children: [
      { text: "Career", href: "/lenses/career" },
      { text: "Founder", href: "/lenses/founder" },
      { text: "Visa", href: "/lenses/visa" },
      { text: "Privacy", href: "/lenses/privacy" },
    ],
  },
  { text: "Hermes", href: "/hermes" },
  { text: "Trust", href: "/trust" },
  { text: "Partners", href: "/partners" },
  { text: "Company", href: "/company" },
];

export const navCta: Link = cta.join;

/* ── Footer ─────────────────────────────────────────────────────────────── */

export const footer = {
  tagline: "A private footprint self-audit for adults 18+.",
  disclaimer: "Informational only. Not legal, hiring or immigration advice.",
  groups: [
    {
      title: "Product",
      links: [
        { text: "How it works", href: "/product" },
        { text: "Optic for Hermes", href: "/hermes" },
        { text: "Join the waitlist", href: "/#join" },
      ],
    },
    {
      title: "Lenses",
      links: [
        { text: "Career", href: "/lenses/career" },
        { text: "Founder", href: "/lenses/founder" },
        { text: "Visa", href: "/lenses/visa" },
        { text: "Privacy", href: "/lenses/privacy" },
      ],
    },
    {
      title: "Trust",
      links: [
        { text: "How we treat your data", href: "/trust" },
        { text: "Privacy notice", href: "/legal/privacy" },
        { text: "Terms of service", href: "/legal/terms" },
        { text: "Consumer protection", href: "/legal/ccpa-certificate" },
      ],
    },
    {
      title: "Company",
      links: [
        { text: "About", href: "/company" },
        { text: "For organizations", href: "/partners" },
        { text: "Contact", href: `mailto:${contact.general}` },
      ],
    },
  ] satisfies FooterGroup[],
  legalLine: "Your files stay on your device.",
} as const;

/* ── Page metadata ──────────────────────────────────────────────────────── */

export const pageMeta = {
  home: {
    path: "/",
    title: "Optic: read your footprint before others do",
    description:
      "See what a recruiter, investor or visa screener may conclude from your public footprint, privately. Join the Optic waitlist.",
  },
  product: {
    path: "/product",
    title: "How Optic works",
    description:
      "Pick who's reading, say how you want to come across, and see what your footprint says instead. Then a calm plan to close the gap.",
  },
  career: {
    path: "/lenses/career",
    title: "Career lens: how a recruiter reads your footprint",
    description:
      "Check your dates, focus and proof of work before a recruiter does. A private self-audit for adults 18+.",
  },
  founder: {
    path: "/lenses/founder",
    title: "Founder lens: how an investor reads your footprint",
    description:
      "See where your story drifts across profiles before investor or buyer diligence begins.",
  },
  visa: {
    path: "/lenses/visa",
    title: "Visa lens: organize your five-year footprint",
    description:
      "List five years of handles and check your public profiles against your application. Informational only, not legal advice.",
  },
  privacy: {
    path: "/lenses/privacy",
    title: "Privacy lens: what a stranger can find about you",
    description:
      "Find forgotten accounts, exposed contact details and usernames that link your identities. Then decide what to change.",
  },
  hermes: {
    path: "/hermes",
    title: "Optic for Hermes v1.0.0: available now",
    description:
      "Optic's open-source footprint audit plugin for Hermes Agent. Local first, available now on GitHub.",
  },
  trust: {
    path: "/trust",
    title: "How Optic treats your data",
    description:
      "What stays with you, what we'll never do, and how to reach us. Plain answers, no fine print.",
  },
  partners: {
    path: "/partners",
    title: "Optic for career centers, accelerators and advisors",
    description:
      "Give students, founders or clients a private footprint self-audit. You never see their accounts or reports.",
  },
  company: {
    path: "/company",
    title: "About Optic",
    description: "Why Optic exists, the principles behind it, and how to reach us.",
  },
} satisfies Record<string, PageMeta>;

export type PageKey = keyof typeof pageMeta;
