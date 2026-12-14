import { cta, pageMeta } from "./site";
import type { LensId, LensPage } from "./types";

/** Section labels shared by every lens page. */
export const lensLabels = {
  audience: "Who it's for",
  moment: "When it matters",
  sample: "A sample reading",
  sampleNote: "Illustrative example.",
  intent: "What you intend to signal",
  focus: "Recommended focus",
  sources: "What you can bring",
} as const;

export const lensOrder: LensId[] = ["career", "founder", "visa", "privacy"];

export const lenses: Record<LensId, LensPage> = {
  /* ── Career ───────────────────────────────────────────────────────────── */
  career: {
    id: "career",
    schemaId: "career",
    href: "/lenses/career",
    meta: pageMeta.career,
    name: "Career",
    reviewer: "a recruiter",
    teaser: "Check your dates, focus and proof of work before a recruiter does.",
    hero: {
      eyebrow: "Career lens",
      title: "Be read for the work you do.",
      body: "Recruiters often look you up before anyone calls. See what they're likely to conclude, and what to adjust first.",
    },
    audience: [
      "Job seekers applying to competitive roles",
      "Professionals changing fields",
      "Graduates whose public history is mostly college",
    ],
    moment: "Before you apply, and again before final rounds, when your resume gets compared with what is public.",
    notices: {
      title: "What a recruiter tends to notice",
      items: [
        {
          title: "Dates and titles that disagree",
          body: "A resume date that differs from LinkedIn often prompts a question.",
        },
        {
          title: "A blurry focus",
          body: "When your bio and pinned work point different ways, you're harder to place.",
        },
        {
          title: "Posts that travel badly",
          body: "Sharp words about past employers can read worse than you meant.",
        },
        {
          title: "Too little to go on",
          body: "An empty profile can count against you too.",
        },
      ],
    },
    sample: {
      sources: "Resume, LinkedIn, GitHub",
      intent: "A focused distributed-systems engineer with a clear track record.",
      findingsLabel: "What a recruiter may notice",
      findings: [
        {
          label: "Role dates disagree",
          detail: "Your resume says May 2023. Your public profile says January 2024.",
          tone: "amber",
        },
        {
          label: "Mixed positioning",
          detail: "Your pinned repos and bio point in different directions.",
          tone: "neutral",
        },
        {
          label: "Latest work is hard to see",
          detail: "Your newest engineering project is several clicks down your GitHub profile.",
          tone: "amber",
        },
      ],
      focus: "Align the role dates, then pin one concrete systems project.",
    },
    sources: {
      body: "Start with what's public. Add more if you like.",
      items: [
        { name: "Resume or CV", detail: "Pasted and compared with your profiles." },
        { name: "LinkedIn", detail: "Profile text or PDF." },
        { name: "Public handles", detail: "GitHub, X and others, seen logged out." },
        { name: "Platform exports", detail: "LinkedIn, X, Reddit, Instagram. Reviewed privately." },
      ],
    },
    boundary: {
      title: "Not hiring advice",
      body: "Optic shows what a reviewer may infer, not what an employer will decide.",
    },
    cta: {
      title: "Check your career footprint first.",
      primary: cta.join,
      secondary: cta.howItWorks,
    },
  },

  /* ── Founder ──────────────────────────────────────────────────────────── */
  founder: {
    id: "founder",
    schemaId: "founder",
    href: "/lenses/founder",
    meta: pageMeta.founder,
    name: "Founder",
    reviewer: "an investor",
    teaser: "Find where your story drifts before diligence does.",
    hero: {
      eyebrow: "Founder lens",
      title: "Let your footprint tell one story.",
      body: "Investors and buyers read your public history. See the story it tells, and where it wavers.",
    },
    audience: [
      "Founders raising or selling to enterprises",
      "Consultants and executives in high-trust deals",
    ],
    moment: "Before you send the deck. Diligence often starts with a search.",
    notices: {
      title: "What an investor tends to notice",
      items: [
        {
          title: "Your one-line pitch",
          body: "Different products on different profiles can read as a lack of focus.",
        },
        {
          title: "Proof of execution",
          body: "Shipped work and customer milestones outweigh announcements.",
        },
        {
          title: "Bio and credential consistency",
          body: "Titles, dates and past companies should match everywhere.",
        },
        {
          title: "Old arguments",
          body: "A heated thread from years ago can distract from your pitch.",
        },
      ],
    },
    sample: {
      sources: "X, LinkedIn, product pages",
      intent: "A disciplined B2B software founder building in one clear market.",
      findingsLabel: "What an investor may notice",
      findings: [
        {
          label: "Narrative drift",
          detail: "Three different product descriptions across your profiles.",
          tone: "amber",
        },
        {
          label: "Traction is hard to see",
          detail: "Your public posts focus on commentary, not customer milestones.",
          tone: "neutral",
        },
        {
          label: "Unfinished pivots",
          detail: "Several pivots announced, earlier projects never closed.",
          tone: "amber",
        },
      ],
      focus: "Use one pitch everywhere and archive outdated project bios.",
    },
    sources: {
      body: "Start with what's public. Add more if you like.",
      items: [
        { name: "Investor bio", detail: "Pasted and compared with your profiles." },
        { name: "LinkedIn", detail: "Profile text or PDF." },
        { name: "Public handles", detail: "X, GitHub and others, seen logged out." },
        { name: "Platform exports", detail: "LinkedIn, X, Reddit, Instagram. Reviewed privately." },
      ],
    },
    boundary: {
      title: "No outcome predictions",
      body: "Optic shows how your footprint may read, not whether anyone will invest.",
    },
    cta: {
      title: "Get your story straight before diligence.",
      primary: cta.join,
      secondary: cta.howItWorks,
    },
  },

  /* ── Visa ─────────────────────────────────────────────────────────────── */
  visa: {
    id: "visa",
    schemaId: "visa",
    href: "/lenses/visa",
    meta: pageMeta.visa,
    name: "Visa",
    reviewer: "a visa screener",
    teaser: "Organize five years of handles and check they match your application.",
    hero: {
      eyebrow: "Visa lens",
      title: "Organize your footprint with care.",
      body: "Some visa applications ask for your social media handles. List them, check them against your application, and review what's public.",
    },
    audience: [
      "Students applying to study abroad (F-1, M-1, J-1)",
      "Workers and families on employment visas (H-1B, H-4)",
      "Visitors preparing for travel (B1/B2)",
    ],
    moment: "Before you fill in your application or make a profile public.",
    notices: {
      title: "What a visa screener may look at",
      items: [
        {
          title: "Five years of handles",
          body: "Including dormant accounts you may have forgotten.",
        },
        {
          title: "Facts that should match",
          body: "Dates, employers and titles, compared with your application.",
        },
        {
          title: "Facts that don't line up",
          body: "Posts that mention work or study details that differ from your application.",
        },
        {
          title: "Context that gets lost",
          body: "Jokes and slang can read differently to an outsider. Optic marks benign ones clearly.",
        },
      ],
    },
    sample: {
      sources: "Five-year handle inventory, public bios",
      intent: "An F-1 applicant whose public profiles match my application.",
      findingsLabel: "What a screener may notice",
      findings: [
        {
          label: "A dormant handle",
          detail: "An inactive 2022 account uses your email and isn't on your list.",
          tone: "amber",
        },
        {
          label: "A title difference",
          detail: "An old conference bio lists a different role title than your CV.",
          tone: "neutral",
        },
        {
          label: "Current profiles match",
          detail: "Academic and employer details agree.",
          tone: "sage",
        },
      ],
      focus: "Review the dormant account and make sure your handle list is complete.",
    },
    sources: {
      body: "Start with a handle checklist. Add more if you like.",
      items: [
        { name: "Handle checklist", detail: "Five years of platforms, active or dormant." },
        { name: "Application history", detail: "Pasted and compared with LinkedIn." },
        { name: "Public profiles", detail: "Seen logged out." },
        { name: "Platform exports", detail: "LinkedIn, X, Reddit, Instagram. Reviewed privately." },
      ],
    },
    boundary: {
      title: "Informational only, not legal advice",
      body: "Optic helps you organize your information and make it consistent. It doesn't advise on disclosure or predict approval. For anything serious, we'll suggest talking to a licensed immigration lawyer.",
    },
    cta: {
      title: "Get organized before you apply.",
      primary: cta.join,
      secondary: cta.trust,
    },
  },

  /* ── Privacy ──────────────────────────────────────────────────────────── */
  privacy: {
    id: "privacy",
    schemaId: "shadow",
    href: "/lenses/privacy",
    meta: pageMeta.privacy,
    name: "Privacy",
    reviewer: "a stranger searching your name",
    teaser: "Find forgotten accounts and details a stranger could use.",
    hero: {
      eyebrow: "Privacy lens",
      title: "See what a stranger can piece together.",
      body: "Small details across old accounts add up. See what someone could learn from them.",
    },
    audience: [
      "Anyone who has been online for years",
      "People recovering from a hacked account",
      "People stepping into a public role",
    ],
    moment: "Before a public moment, or after a scare.",
    notices: {
      title: "What a stranger can find",
      items: [
        {
          title: "Contact details",
          body: "Personal emails and phone numbers on old profiles.",
        },
        {
          title: "Reused usernames",
          body: "One handle used everywhere can link an anonymous account to your real name.",
        },
        {
          title: "Location clues",
          body: "Tags and check-ins that point to where you live or work.",
        },
        {
          title: "Forgotten accounts",
          body: "Profiles you stopped using that are still public.",
        },
      ],
    },
    sample: {
      sources: "Old forums, public profiles, search results",
      intent: "A private person with few personal details online.",
      findingsLabel: "What a stranger may find",
      findings: [
        {
          label: "Personal email exposed",
          detail: "A forgotten 2021 profile lists your primary email.",
          tone: "amber",
        },
        {
          label: "Linked identities",
          detail: "The same username ties an anonymous forum thread to your real name.",
          tone: "amber",
        },
        {
          label: "Location clues",
          detail: "Older posts repeat the same neighborhood tag.",
          tone: "neutral",
        },
      ],
      focus: "Remove the email from the old profile, then stop reusing that handle.",
    },
    sources: {
      body: "Start with your name and handles. Add more if you like.",
      items: [
        { name: "Handles you remember", detail: "Checked for public visibility." },
        { name: "Your name or email", detail: "Searched logged out for forgotten profiles." },
        { name: "Platform exports", detail: "LinkedIn, X, Reddit, Instagram. Reviewed privately." },
      ],
    },
    boundary: {
      title: "Only for yourself",
      body: "Using Optic to look up someone else is against our terms.",
    },
    cta: {
      title: "Find what you've left behind.",
      primary: cta.join,
      secondary: cta.trust,
    },
  },
};
