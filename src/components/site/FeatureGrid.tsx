import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { Window } from "./Window";
import { SpotImage, type SpotName } from "./SpotImage";
import type { LinkItem, WindowTone } from "./types";

export interface FeatureItem {
  title: string;
  body: string;
  eyebrow?: string;
  /** Short status label, e.g. a verdict ("Fix date"). */
  badge?: string;
  /** Small footer line, e.g. the evidence source. */
  meta?: string;
  link?: LinkItem;
  /** Single decorative glyph before the title (■ ◆ » …). */
  glyph?: string;
  image?: SpotName;
}

export interface FeatureGridProps {
  items: FeatureItem[];
  columns?: 2 | 3 | 4;
  /**
   * plain: text only · rules: dashed rule above each item ·
   * cards: each item is a small nested window (eyebrow → legend, badge → top-right).
   */
  variant?: "plain" | "rules" | "cards";
  /** Tone of the card windows (cards variant). */
  cardTone?: WindowTone;
  headingAs?: "h3" | "h4";
  className?: string;
}

/**
 * Responsive grid on a 12-column track. When items don't fill the last row,
 * the *first* items widen (e.g. 5 items in 3 columns → 2 wide + 3 narrow).
 */
export function FeatureGrid({
  items,
  columns = 3,
  variant = "rules",
  cardTone = "blue",
  headingAs = "h3",
  className,
}: FeatureGridProps) {
  const H = headingAs;
  const span = 12 / columns;
  const lead = items.length % columns;
  const leadSpan = lead ? 12 / lead : span;

  return (
    <ul className={cn("fgrid", variant === "cards" && "fgrid--cards", className)}>
      {items.map((it, i) => {
        const style = { "--span": i < lead ? leadSpan : span } as React.CSSProperties;
        const content = (
          <>
            {it.image ? (
              <SpotImage name={it.image} tone={variant === "cards" ? cardTone : "grey"} size={128} decorative />
            ) : null}
            {(variant !== "cards" && it.eyebrow) || it.badge ? (
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                {variant !== "cards" && it.eyebrow ? <span className="fcard__eyebrow">{it.eyebrow}</span> : null}
                {it.badge ? <span className="badge">[{it.badge}]</span> : null}
              </div>
            ) : null}
            <H className="fcard__title">
              {it.glyph ? (
                <span aria-hidden="true" className="fcard__glyph">
                  {it.glyph}
                </span>
              ) : null}
              {it.title}
            </H>
            <p className="fcard__body">{it.body}</p>
            {it.meta ? <p className="fcard__meta">{it.meta}</p> : null}
            {it.link ? (
              <Link className="fcard__link" href={it.link.href}>
                {it.link.text} <span aria-hidden="true">→</span>
              </Link>
            ) : null}
          </>
        );

        if (variant === "cards") {
          return (
            <li key={it.title} style={style}>
              <Window
                as="article"
                nested
                tone={cardTone}
                title={it.eyebrow}
                titleAlign="left"
                className="h-full"
              >
                <div className="fcard">{content}</div>
              </Window>
            </li>
          );
        }
        return (
          <li key={it.title} style={style} className={cn("fcard", variant === "rules" && "fcard--rule")}>
            {content}
          </li>
        );
      })}
    </ul>
  );
}
