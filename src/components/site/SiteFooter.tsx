import Link from "next/link";
import { DitherWordmark } from "@/components/fx/DitherWordmark";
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

export interface SiteFooterProps {
  groups?: FooterGroup[];
  tagline?: string;
  disclaimer?: string;
  /** Right side of the bottom status line. */
  statusLine?: string;
  /** Show the big dithered wordmark. Default true. */
  wordmark?: boolean;
}

const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);

/** Grey footer: link groups, the dithered Times wordmark, a status line. */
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
        <div className="site-footer__grid" style={{ ["--footer-cols" as string]: groups.length }}>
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
                    {isExternal(l.href) ? <a href={l.href}>{l.text}</a> : <Link href={l.href}>{l.text}</Link>}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {wordmark ? (
          <div className="site-footer__mark">
            <DitherWordmark />
          </div>
        ) : null}

        <div className="site-footer__status">
          <p>© {new Date().getFullYear()} Optic</p>
          <p>{statusLine}</p>
        </div>
      </div>
    </footer>
  );
}
