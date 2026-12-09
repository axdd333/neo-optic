/**
 * Plain prop shapes used across the kit. Structurally identical to the
 * shapes in src/content/types.ts, so content modules map straight onto them.
 */
export type WindowTone = "blue" | "grey" | "white" | "black";

export interface LinkItem {
  text: string;
  href: string;
}

export interface NavItem extends LinkItem {
  children?: LinkItem[];
}

export interface FooterGroup {
  title: string;
  links: LinkItem[];
}

export type FindingTone = "amber" | "sage" | "neutral";

export interface FindingItem {
  label: string;
  detail: string;
  tone: FindingTone;
}

/** Tone class that scopes colour roles (--ink, --link, --accent …). */
export const toneClass = (tone: WindowTone | undefined) => (tone ? `tone-${tone}` : "");

/** Light tones (grey/white) need dark artwork; blue/black need light. */
export const isLightTone = (tone: WindowTone) => tone === "grey" || tone === "white";
