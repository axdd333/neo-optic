import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "md" | "sm";

interface CommonProps {
  /** primary = green, secondary = grey "menu" button, ghost = text link. */
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Stretch to the container width. */
  block?: boolean;
}

export const buttonClass = ({ variant = "primary", size = "md", block }: CommonProps = {}) =>
  cn(
    "btn",
    variant === "secondary" && "btn--secondary",
    variant === "ghost" && "btn--ghost",
    size === "sm" && "btn--sm",
    block && "btn--block"
  );

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, CommonProps {
  loading?: boolean;
  loadingLabel?: string;
}

/** Green outset button with a hard shadow; pressed = shadow off + 4px shift. */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant, size, block, loading, loadingLabel, className, children, disabled, type = "button", ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(buttonClass({ variant, size, block }), className)}
      {...rest}
    >
      {loading ? (
        <>
          <span>{loadingLabel ?? children}</span>
          <span aria-hidden="true" className="btn__spinner">
            █
          </span>
        </>
      ) : (
        children
      )}
    </button>
  );
});

export interface ButtonLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">,
    CommonProps {
  href: string;
}

const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);

/** Same look as Button, for navigation. Uses next/link for internal routes. */
export function ButtonLink({ href, variant, size, block, className, children, ...rest }: ButtonLinkProps) {
  const cls = cn(buttonClass({ variant, size, block }), className);
  if (isExternal(href)) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
