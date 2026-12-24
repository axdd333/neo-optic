import * as React from "react";
import { cn } from "@/lib/cn";
import { ScrambleText } from "@/components/fx/ScrambleText";

export interface EyebrowProps {
  children: string;
  /** Decode from glyph noise when it scrolls in. */
  scramble?: boolean;
  as?: "p" | "span" | "div";
  className?: string;
}

/** Small uppercase label above a heading (accent colour of the tone). */
export function Eyebrow({ children, scramble, as = "p", className }: EyebrowProps) {
  const Tag = as;
  return (
    <Tag className={cn("eyebrow", className)}>
      {scramble ? <ScrambleText text={children} /> : children}
    </Tag>
  );
}

export interface SectionTitleProps {
  title: string;
  eyebrow?: string;
  /** Intro paragraph under the title (≤ 60ch). */
  body?: React.ReactNode;
  as?: "h2" | "h3";
  id?: string;
  align?: "center" | "left";
  /** Draw the ══╡ … ╞══ flourish. Default true. */
  flourish?: boolean;
  scrambleEyebrow?: boolean;
  className?: string;
}

/**
 * Section heading with the DOS box-drawing flourish. The flourish is
 * aria-hidden, so the accessible name is just the title.
 */
export function SectionTitle({
  title,
  eyebrow,
  body,
  as = "h2",
  id,
  align = "center",
  flourish = false,
  scrambleEyebrow,
  className,
}: SectionTitleProps) {
  const H = as;
  return (
    <header className={cn("section-head", align === "left" && "section-head--left", className)}>
      {eyebrow ? <Eyebrow scramble={scrambleEyebrow}>{eyebrow}</Eyebrow> : null}
      <H id={id} className={cn("section-title", align === "left" && "section-title--left")}>
        {flourish && align === "center" ? (
          <span aria-hidden="true" className="section-title__flourish">
            ══╡
          </span>
        ) : null}
        <span className="section-title__text">{title}</span>
        {flourish ? (
          <span aria-hidden="true" className="section-title__flourish">
            ╞══
          </span>
        ) : null}
      </H>
      {body ? <div className="section-head__body">{body}</div> : null}
    </header>
  );
}

export interface ProseProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: "div" | "article" | "section";
}

/** Long-form text: 68ch measure, 8px rhythm, ■ bullets. */
export function Prose({ as = "div", className, ...rest }: ProseProps) {
  const Tag = as;
  return <Tag className={cn("prose", className)} {...rest} />;
}
