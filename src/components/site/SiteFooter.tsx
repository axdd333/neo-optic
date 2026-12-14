import Link from "next/link";
import { DitherWordmark } from "@/components/fx/DitherWordmark";
import { LiveStatusBar } from "./LiveStatusBar";
import type { FooterGroup } from "./types";

export const DEFAULT_FOOTER_GROUPS: FooterGroup[] = [
  {
    title: "Product",
    links: [
      { text: "How it works", href: "/product" },
      { text: "Lenses", href: "/lenses/career" },
      { text: "Hermes plugin", href: "/hermes" },
      { text: "Join the waitlist", href: "/#join" },
    ],
  },
  {
    title: "Trust",
    links: [
      { text: "Trust & security", href: "/trust" },
      { text: "Privacy notice", href: "/legal/privacy" },
      { text: "Terms", href: "/legal/terms" },
      { text: "Consumer protection", href: "/legal/ccpa-certificate" },
    ],
  },
  {
    title: "Company",
    links: [
      { text: "Company", href: "/company" },
      { text: "Partners", href: "/partners" },
      { text: "Contact", href: "mailto:hello@optic.app" },
    ],
  },
];

const REAL_SPEC_BADGES = [
  { left: "HERMES", right: "v0.5.1 LIVE", href: "/hermes", accent: "#006622", ink: "#55ff77" },
  { left: "ARCHIVES", right: "LOCAL ONLY", href: "/trust", accent: "#0000aa", ink: "#ffff55" },
  { left: "PASSWORDS", right: "NEVER ASKED", href: "/trust", accent: "#3465a4", ink: "#55ffff" },
  { left: "SCOPE", right: "18+ SELF ONLY", href: "/legal/terms", accent: "#990000", ink: "#ffff55" },
  { left: "TRAINING", right: "NEVER", href: "/legal/privacy", accent: "#333333", ink: "#ffffff" },
  {
    left: "GITHUB",
    right: "OPTIC-HERMES",
    href: "https://github.com/axdd333/optic-hermes",
    accent: "#0000aa",
    ink: "#55ffff",
    external: true,
  },
] as const;

export interface SiteFooterProps {
  groups?: FooterGroup[];
  tagline?: string;
  disclaimer?: string;
  statusLine?: string;
  wordmark?: boolean;
}

const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);

/** OG grey footer: link groups, real 88x31 guarantee badges, dithered Times wordmark, live status bar. */
export function SiteFooter({
  groups = DEFAULT_FOOTER_GROUPS,
  tagline = "A private footprint self-audit for adults 18+.",
  disclaimer = "Informational only. Not legal, hiring or immigration advice.",
  statusLine = "Raw archives stay on your device.",
  wordmark = true,
}: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="container-page">
        <div
          className="site-footer__grid"
          style={{ ["--footer-cols" as string]: groups.length }}
        >
          <div>
            <Link href="/" className="menubar__brand" aria-label="Optic home">
              <span aria-hidden="true" className="menubar__sys">
                ≡
              </span>
              <span className="menubar__word">Optic</span>
            </Link>
            <p className="site-footer__blurb">{tagline}</p>
            <p className="site-footer__blurb">{disclaimer}</p>
          </div>
          {groups.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <p className="site-footer__group-title">{g.title}</p>
              <ul className="site-footer__links">
                {g.links.map((l) => (
                  <li key={l.href + l.text}>
                    {isExternal(l.href) ? (
                      <a href={l.href}>{l.text}</a>
                    ) : (
                      <Link href={l.href}>{l.text}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="site-footer__badges" aria-label="Optic architectural guarantees">
          {REAL_SPEC_BADGES.map((b) => {
            const style = {
              "--badge-accent": b.accent,
              "--badge-ink": b.ink,
            } as React.CSSProperties;
            const inner = (
              <>
                <span className="badge88__left">{b.left}</span>
                <span className="badge88__right">{b.right}</span>
              </>
            );
            return "external" in b && b.external ? (
              <a
                key={b.left + b.right}
                href={b.href}
                target="_blank"
                rel="noopener noreferrer"
                className="badge88"
                style={style}
              >
                {inner}
              </a>
            ) : (
              <Link key={b.left + b.right} href={b.href} className="badge88" style={style}>
                {inner}
              </Link>
            );
          })}
        </div>

        {wordmark ? (
          <div className="site-footer__mark">
            <DitherWordmark />
          </div>
        ) : null}

        <LiveStatusBar statusLine={statusLine} />
      </div>
    </footer>
  );
}
