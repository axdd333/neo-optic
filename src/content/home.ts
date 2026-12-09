import { lensOrder, lenses } from "./lenses";
import { contact, cta, ctaNotes, pageMeta } from "./site";
import type {
  FaqItem,
  Hero,
  Item,
  LinkedItem,
  SampleCard,
  SectionIntro,
  Step,
} from "./types";

export const home = {
  meta: pageMeta.home,

  hero: {
    eyebrow: "Optic · Early access",
    title: "Read your footprint before others do.",
    body: "Recruiters, investors and visa screeners look you up. Optic shows you what they're likely to conclude, privately, with a calm plan for what to change.",
    primary: cta.join,
    secondary: { text: "See how it works", href: "/product" },
    hermesNote: { text: "Arriving first as a plugin for Hermes Agent", href: "/hermes" },
    trust: ["Your archives stay on your device", "Nothing is shared without your OK", "For yourself only · 18+"],
  } satisfies Hero,

  problem: {
    eyebrow: "Why it matters",
    title: "You know what you meant. A stranger only sees what's left.",
    body: "An old reply makes sense to you. To someone with five minutes and your name, it can tell a different story.",
  } satisfies SectionIntro,

  lenses: {
    intro: {
      eyebrow: "Four lenses",
      title: "Choose who's reading.",
      body: "Each lens looks at your footprint the way one kind of reviewer would.",
    } satisfies SectionIntro,
    items: lensOrder.map(
      (id): LinkedItem => ({
        title: lenses[id].name,
        body: lenses[id].teaser,
        link: { text: `The ${lenses[id].name} lens`, href: lenses[id].href },
      }),
    ),
  },

  howItWorks: {
    intro: {
      eyebrow: "How it works",
      title: "Start small. Go deeper only if you want to.",
    } satisfies SectionIntro,
    steps: [
      {
        index: "01",
        title: "Tell us how you want to come across",
        body: "Pick a lens and write one line, like “a focused systems engineer.”",
      },
      {
        index: "02",
        title: "Share what's already public",
        body: "Your handles, bio or resume. No passwords, ever.",
      },
      {
        index: "03",
        title: "See the gap, and what to do",
        body: "What a reviewer may conclude, the evidence behind it, and where to start.",
      },
    ] satisfies Step[],
    link: cta.howItWorks,
  },

  samples: {
    intro: {
      eyebrow: "Sample findings",
      title: "Small details change how you're read.",
      body: "Including harmless things worth keeping.",
    } satisfies SectionIntro,
    cards: [
      {
        lens: "career",
        lensLabel: "Career",
        verdict: "strengthen",
        verdictLabel: "Pin recent work",
        title: "Your best work is hard to find.",
        body: "Your top pinned project is from college. Recent work sits three scrolls down.",
        source: "GitHub profile",
      },
      {
        lens: "founder",
        lensLabel: "Founder",
        verdict: "strengthen",
        verdictLabel: "Align your story",
        title: "Three pitches in six months.",
        body: "Each profile describes a different product. To an investor, that can read as drift.",
        source: "X bio vs. product page",
      },
      {
        lens: "visa",
        lensLabel: "Visa",
        verdict: "review",
        verdictLabel: "Review handle",
        title: "A dormant account from 2022.",
        body: "An old profile linked to your email isn't on your handle list.",
        source: "Five-year handle list",
      },
      {
        lens: "privacy",
        lensLabel: "Privacy",
        verdict: "review",
        verdictLabel: "Remove email",
        title: "Your personal email, in plain view.",
        body: "An old forum profile shows your name beside your main email.",
        source: "Public forum profile",
      },
      {
        lens: "career",
        lensLabel: "Career",
        verdict: "keep",
        verdictLabel: "Benign · Keep",
        title: "Cricket banter in Hinglish.",
        body: "Everyday cultural expression. Optic marks it benign, so you don't erase harmless history.",
        source: "Public reply thread",
      },
    ] satisfies SampleCard[],
  },

  privacy: {
    intro: {
      eyebrow: "Private by design",
      title: "Your footprint stays yours.",
      body: "For a deeper look, your archive files never leave your device: names are hidden, you see exactly what's shared first, and nothing is kept afterward. We never sell your data or train on it.",
    } satisfies SectionIntro,
    link: cta.trust,
  },

  hermes: {
    intro: {
      eyebrow: "Coming first",
      title: "Optic for Hermes.",
      body: "Our first release is a plugin for Hermes Agent, the open-source AI agent by Nous Research. Ask your agent how your footprint reads, right where you already work.",
    } satisfies SectionIntro,
    link: cta.hermes,
  },

  boundaries: {
    intro: {
      eyebrow: "Boundaries",
      title: "What Optic is, and isn't.",
    } satisfies SectionIntro,
    items: [
      { title: "For yourself only", body: "Optic reviews your own footprint. Never anyone else's." },
      { title: "Not legal or immigration advice", body: "For legal questions, talk to a licensed professional." },
      { title: "No promised outcomes", body: "Optic shows what a reviewer may conclude, not what they'll decide." },
      {
        title: "Fix, don't erase",
        body: "Wiping everything can look as odd as a contradiction. We help you choose what's worth changing.",
      },
    ] satisfies Item[],
  },

  faq: {
    intro: { eyebrow: "Questions", title: "Good to know" } satisfies SectionIntro,
    items: [
      {
        question: "What is Optic, in one line?",
        answer: "A private way to see what others may conclude from your public footprint, and what to do about it.",
      },
      {
        question: "Does it cost anything?",
        answer: "Joining the waitlist is free. We'll share pricing before launch, and nothing is ever charged without you choosing it.",
      },
      {
        question: "What happens to my information?",
        answer: "Anything you paste for a quick check is used once, then discarded. For a deeper look, your archive files stay on your device: only a short excerpt, with names hidden, is reviewed after you approve it. We never sell your data or use it to train AI.",
        link: cta.trust,
      },
      {
        question: "Who is it for?",
        answer: "Adults 18 and over, reviewing their own footprint. Job seekers, founders, people applying for visas, and anyone who's been online a while.",
      },
      {
        question: "Is this legal or immigration advice?",
        answer: "No. Optic helps you organize and understand your public information. For legal questions, please talk to a licensed professional.",
      },
      {
        question: "What's Optic for Hermes?",
        answer: "Our first release: a plugin that brings Optic's lenses into Hermes Agent. Join from the Hermes page and you'll hear first.",
        link: cta.hermes,
      },
      {
        question: "When do I get access?",
        answer: `In small groups. Hermes users get the plugin first; the full platform follows for job seekers, founders and international applicants. Questions in the meantime? Write to ${contact.general}.`,
      },
    ] satisfies FaqItem[],
  },

  join: {
    title: "Join the waitlist.",
    body: "We're inviting people in small groups. Leave your email and we'll write when it's your turn.",
    note: ctaNotes.join,
    partner: { text: "Running a career center, accelerator or advising practice?", href: "/partners" },
  },

} as const;
