import * as React from "react";
import { cn } from "@/lib/cn";
import { Window } from "./Window";
import { ButtonLink } from "./Button";
import { Breadcrumb, type BreadcrumbItem } from "./Breadcrumb";
import { Eyebrow } from "./Text";
import { CRTGlow } from "@/components/fx/CRTGlow";
import type { LinkItem, WindowTone } from "./types";

export interface PageHeroProps {
  title: string;
  eyebrow?: string;
  /** Intro paragraph (≤ 58ch). */
  body?: React.ReactNode;
  /** serif = Times display (home / brand moments); mono = UI heading. */
  titleFont?: "serif" | "mono";
  primary?: LinkItem;
  secondary?: LinkItem;
  /** Short reassurance lines rendered as an [x] list under a dashed rule. */
  trust?: string[];
  breadcrumb?: BreadcrumbItem[];
  /** Legend in the top border. */
  windowTitle?: string;
  tone?: WindowTone;
  /** Right-hand visual (SpotImage, AsciiLens …). */
  visual?: React.ReactNode;
  /** Layer behind the content, e.g. <VantaField />. */
  background?: React.ReactNode;
  /** Faint scanline/vignette overlay behind the text. */
  crt?: boolean;
  /** Extra content under the actions (e.g. a form). */
  children?: React.ReactNode;
  id?: string;
  className?: string;
}

/** Top-of-page window for inner pages. Renders the page's single <h1>. */
export function PageHero({
  title,
  eyebrow,
  body,
  titleFont = "mono",
  primary,
  secondary,
  trust,
  breadcrumb,
  windowTitle,
  tone = "blue",
  visual,
  background,
  crt,
  children,
  id,
  className,
}: PageHeroProps) {
  const headingId = React.useId();
  const backdrop =
    background || crt ? (
      <>
        {background ? (
          <div aria-hidden="true" className="page-hero__bg">
            {background}
          </div>
        ) : null}
        {crt ? <CRTGlow /> : null}
      </>
    ) : undefined;

  return (
    <Window
      as="section"
      id={id}
      tone={tone}
      title={windowTitle}
      aria-labelledby={headingId}
      backdrop={backdrop}
      className={cn("page-hero", className)}
    >
      <div className={cn("page-hero__inner", visual && "page-hero__inner--visual")}>
        <div className="page-hero__text">
          {breadcrumb ? <Breadcrumb items={breadcrumb} /> : null}
          {eyebrow ? <Eyebrow scramble>{eyebrow}</Eyebrow> : null}
          <h1 id={headingId} className={titleFont === "serif" ? "display display--md" : "heading-mono"}>
            {title}
          </h1>
          {body ? <div className="lead">{body}</div> : null}
          {primary || secondary ? (
            <div className="btn-row">
              {primary ? <ButtonLink href={primary.href}>{primary.text}</ButtonLink> : null}
              {secondary ? (
                <ButtonLink href={secondary.href} variant="ghost">
                  {secondary.text}
                </ButtonLink>
              ) : null}
            </div>
          ) : null}
          {children}
        </div>
        {visual ? <div className="page-hero__visual">{visual}</div> : null}
      </div>
      {trust?.length ? <TrustList items={trust} /> : null}
    </Window>
  );
}

/** Reassurance row. The default "[x]" reads as ticked, so a page can pass its own `marker`. */
export function TrustList({
  items,
  className,
  marker = "[x]",
}: {
  items: string[];
  className?: string;
  marker?: string;
}) {
  return (
    <ul className={cn("trust-list", className)}>
      {items.map((t) => (
        <li key={t}>
          <span aria-hidden="true" className="marker">
            {marker}{" "}
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}
