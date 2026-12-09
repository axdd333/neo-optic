import { ctaNotes, pageMeta } from "./site";
import type { Item, Link, SectionIntro } from "./types";

/** Scrolls to this page's own waitlist form, which tags signups as "hermes-plugin". */
const joinAsHermesUser: Link = { text: "Join as a Hermes user", href: "#join" };

/**
 * Optic for Hermes: Optic ships first as a plugin for Hermes Agent
 * (the open-source agent by Nous Research), before the full platform.
 * Keep claims limited to what's decided: no install steps, dates or feature lists yet.
 */
export const hermes = {
  meta: pageMeta.hermes,

  hero: {
    eyebrow: "Coming first",
    title: "Optic for Hermes.",
    body: "Our first release is a plugin for Hermes Agent. Ask your agent how your footprint reads, and get Optic's calm, evidence-first answer right where you already work.",
    primary: joinAsHermesUser,
  },

  what: {
    intro: {
      eyebrow: "What it is",
      title: "Optic's lenses, inside your agent",
    } satisfies SectionIntro,
    items: [
      {
        title: "The same four lenses",
        body: "Career, Founder, Visa and Privacy. Choose who's reading, and say how you want to come across.",
      },
      {
        title: "The same principles",
        body: "For reviewing yourself only. Optic never trains on your content or reports you to anyone. We'll share the plugin's privacy details before release.",
      },
      {
        title: "Why a plugin first",
        body: "It lets us ship sooner, to people who already work with an agent, and learn from them. The full Optic platform follows, and waitlist members hear about both.",
      },
    ] satisfies Item[],
  },

  who: {
    intro: {
      eyebrow: "Who it's for",
      title: "People who already run Hermes",
      body: "Hermes Agent is an open-source AI agent by Nous Research that people run on their own computers and servers. If it's part of your day, the plugin is the quickest way to try Optic. If it isn't, the waitlist still gets you the full platform.",
    } satisfies SectionIntro,
  },

  join: {
    title: "Hear first when the plugin is ready.",
    body: "Join from here and we'll know you use Hermes. Hermes users get the first invites.",
    primary: joinAsHermesUser,
    note: ctaNotes.join,
  },

  independence:
    "Hermes Agent is an open-source project by Nous Research. Optic is independent and not affiliated with Nous Research.",

} as const;
