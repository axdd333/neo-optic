import * as React from "react";
import { cn } from "@/lib/cn";
import { toneClass, type WindowTone } from "./types";

type WindowElement = "section" | "div" | "article" | "aside" | "header" | "footer" | "form" | "nav";

export interface WindowProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Legend set into the top double border, like Curve's fieldsets. */
  title?: React.ReactNode;
  /** Element for the legend. Use "h2" when the legend is the section heading. */
  titleAs?: "div" | "p" | "h2" | "h3";
  titleAlign?: "center" | "left";
  /** Small item on the top-right of the border (status, count, badge). */
  titleRight?: React.ReactNode;
  tone?: WindowTone;
  as?: WindowElement;
  /** Smaller border + shadow for a window inside a window. */
  nested?: boolean;
  /** No inner padding (for media / full-bleed content). */
  flush?: boolean;
  /** Absolutely-positioned layer behind the body (VantaField, CRTGlow). */
  backdrop?: React.ReactNode;
}

/**
 * OG double-ruled Turbo Vision window enhanced with 2x2 pixel-dithered
 * halftone drop shadow, surface texturing, and corner [■] frame glyph.
 */
export function Window({
  title,
  titleAs = "div",
  titleAlign = "center",
  titleRight,
  tone = "grey",
  as = "section",
  nested = false,
  flush = false,
  backdrop,
  className,
  children,
  ...rest
}: WindowProps) {
  const id = React.useId();
  const legendId = `${id}-legend`;
  const Tag = as;
  const Legend = titleAs;
  const labelled =
    title != null &&
    !rest["aria-label"] &&
    !rest["aria-labelledby"] &&
    (as === "section" || as === "aside" || as === "nav");

  return (
    <Tag
      {...rest}
      aria-labelledby={labelled ? legendId : rest["aria-labelledby"]}
      className={cn(
        "win",
        toneClass(tone),
        nested && "win--nested",
        flush && "win--flush",
        className
      )}
    >
      {backdrop}
      {!nested && titleAlign !== "left" ? (
        <span aria-hidden="true" className="win__corner">
          [■]
        </span>
      ) : null}
      {title != null ? (
        <Legend
          id={legendId}
          className={cn("win__legend", titleAlign === "left" && "win__legend--left")}
        >
          {title}
        </Legend>
      ) : null}
      {titleRight != null ? <div className="win__aside">{titleRight}</div> : null}
      <div className="win__body">{children}</div>
    </Tag>
  );
}

export interface PanelProps extends React.HTMLAttributes<HTMLElement> {
  tone?: WindowTone;
  flat?: boolean;
  label?: React.ReactNode;
  as?: "div" | "section" | "article" | "aside" | "figure";
}

export function Panel({ tone, flat, label, as = "div", className, children, ...rest }: PanelProps) {
  const Tag = as;
  return (
    <Tag {...rest} className={cn("panel", toneClass(tone), flat && "panel--flat", className)}>
      {label != null ? <span className="panel__label">{label}</span> : null}
      {children}
    </Tag>
  );
}
