import * as React from "react";
import { cn } from "@/lib/cn";
import { Window } from "./Window";
import { ButtonLink } from "./Button";
import { Eyebrow } from "./Text";
import { CRTGlow } from "@/components/fx/CRTGlow";
import type { LinkItem, WindowTone } from "./types";

export interface CTABandProps {
  title: string;
  eyebrow?: string;
  body?: React.ReactNode;
  primary?: LinkItem;
  secondary?: LinkItem;
  /** Small line under the actions ("Free during early access. Adults 18+."). */
  note?: string;
  /** Right column (e.g. <WaitlistForm />). Replaces primary/secondary placement. */
  children?: React.ReactNode;
  /** Content under both columns, after a dashed rule. */
  footer?: React.ReactNode;
  tone?: WindowTone;
  windowTitle?: string;
  id?: string;
  className?: string;
}

/** Closing call-to-action window: copy left, actions or a form right. */
export function CTABand({
  title,
  eyebrow,
  body,
  primary,
  secondary,
  note,
  children,
  footer,
  tone = "blue",
  windowTitle,
  id,
  className,
}: CTABandProps) {
  const headingId = React.useId();
  const actions =
    primary || secondary ? (
      <div className="stack-2">
        <div className="btn-row">
          {primary ? <ButtonLink href={primary.href}>{primary.text}</ButtonLink> : null}
          {secondary ? (
            <ButtonLink href={secondary.href} variant="secondary">
              {secondary.text}
            </ButtonLink>
          ) : null}
        </div>
        {note ? <p className="meta">{note}</p> : null}
      </div>
    ) : null;

  return (
    <Window
      id={id}
      tone={tone}
      title={windowTitle}
      titleRight="FREE · 18+"
      backdrop={tone === "blue" || tone === "black" ? <CRTGlow /> : undefined}
      aria-labelledby={headingId}
      className={cn("scroll-mt-24", className)}
    >
      <div className="split split--end">
        <div className="stack-3">
          {eyebrow ? <Eyebrow scramble>{eyebrow}</Eyebrow> : null}
          <h2 id={headingId} className="heading-mono">
            {title}
          </h2>
          {body ? <div className="lead">{body}</div> : null}
          {children ? actions : null}
        </div>
        <div>{children ?? actions}</div>
      </div>
      {footer ? <div className="mt-8 border-t border-dashed border-rule pt-6">{footer}</div> : null}
    </Window>
  );
}
