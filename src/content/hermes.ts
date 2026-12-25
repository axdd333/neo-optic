import { ctaNotes, pageMeta } from "./site";
import type { Item, Link, SectionIntro } from "./types";

/** Scrolls to this page's own waitlist form, which tags signups as "hermes-plugin". */
const joinAsHermesUser: Link = { text: "Join the web waitlist", href: "#join" };
const pluginRepo: Link = { text: "Install from GitHub", href: "https://github.com/tryoptic-cc/optic-hermes" };

/**
 * Optic for Hermes: Optic ships first as an open-source plugin for Hermes Agent
 * (by Nous Research), before the full web platform.
 */
export const hermes = {
  meta: pageMeta.hermes,

  hero: {
    eyebrow: "Available now · v1.0.0",
    title: "Optic for Hermes.",
    body: "Our first release is an open-source plugin for Hermes Agent. Ask your agent how your footprint reads, and get Optic's calm, evidence-first readout right where you already work.",
    primary: pluginRepo,
    secondary: joinAsHermesUser,
  },

  what: {
    intro: {
      eyebrow: "How the plugin works",
      title: "Local first, then open public sources",
    } satisfies SectionIntro,
    items: [
      {
        title: "Reads locally, offline",
        body: "Checks your Hermes notes, git identity, local repos, resume and social archives with network calls blocked in code.",
      },
      {
        title: "Clears working copies first",
        body: "Overwrites and removes temporary copies before going online. Only confirmed public handles and websites are checked on free, key-less sources.",
      },
      {
        title: "On-device first impressions",
        body: "An optional small open model runs locally on your own computer to show generous and skeptical reads across Career, Founder, Visa and Privacy.",
      },
    ] satisfies Item[],
  },

  install: {
    intro: {
      eyebrow: "Install in Hermes",
      title: "Three commands to run your first audit",
    } satisfies SectionIntro,
    steps: [
      {
        title: "Install and enable the plugin",
        body: "hermes plugins install https://github.com/tryoptic-cc/optic-hermes && hermes plugins enable optic",
      },
      {
        title: "Run an audit in chat or CLI",
        body: "Ask Hermes \"how do I come across online?\" or run `hermes optic run` in your terminal (18+ self-audit only).",
      },
      {
        title: "Optional: enable on-device first impressions",
        body: "Run `hermes optic setup` once to install the local Qwen model on your computer. Delete everything anytime with `hermes optic forget`.",
      },
    ],
  },

  who: {
    intro: {
      eyebrow: "Who it's for",
      title: "People who already run Hermes",
      body: "Hermes Agent is an open-source AI agent by Nous Research that people run on their own computers and servers. If it's part of your day, install the plugin now. If you want the browser-based Optic platform without Hermes, join the waitlist below.",
    } satisfies SectionIntro,
  },

  join: {
    title: "Want the full browser platform too?",
    body: "Join from here and we'll tag you as a Hermes user for early platform invites.",
    primary: joinAsHermesUser,
    note: ctaNotes.join,
  },

  independence:
    "Hermes Agent is an open-source project by Nous Research. Optic is independent and not affiliated with Nous Research.",

} as const;
