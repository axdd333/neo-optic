import Link from "next/link";
import { cn } from "@/lib/cn";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  /** Override the DOS 8.3 short name shown on screen. */
  short?: string;
}

/** "Trust & security" → "TRUST&~1"; "Partners" → "PARTNERS". */
export function dosName(label: string): string {
  const clean = label.toUpperCase().replace(/[^A-Z0-9&-]/g, "");
  return clean.length <= 8 ? clean : `${clean.slice(0, 6)}~1`;
}

export interface BreadcrumbProps {
  /** Path from the root, e.g. [{label:"Optic",href:"/"},{label:"Trust"}]. */
  items: BreadcrumbItem[];
  /** Blinking cursor after the prompt. Default true (static under reduced motion). */
  cursor?: boolean;
  className?: string;
}

/**
 * Breadcrumb as a DOS prompt: C:\OPTIC\TRUST>_ . Screen readers get the full
 * labels; the drive letter, separators and 8.3 names are visual only.
 */
export function Breadcrumb({ items, cursor = true, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn("crumb", className)}>
      <ol>
        <li aria-hidden="true" className="crumb__drive">
          C:\
        </li>
        {items.map((it, i) => {
          const last = i === items.length - 1;
          const shown = it.short ?? dosName(it.label);
          const visual = (
            <>
              <span aria-hidden="true">{shown}</span>
              <span className="sr-only">{it.label}</span>
            </>
          );
          return (
            <li key={`${it.label}-${i}`}>
              {it.href && !last ? (
                <Link href={it.href}>{visual}</Link>
              ) : (
                <span className={last ? "crumb__current" : undefined} aria-current={last ? "page" : undefined}>
                  {visual}
                </span>
              )}
              <span aria-hidden="true" className="crumb__sep">
                {last ? ">" : "\\"}
              </span>
              {last && cursor ? (
                <span aria-hidden="true" className="crumb__cursor">
                  _
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
