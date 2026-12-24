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

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn("crumb", className)}>
      <ol>
        {items.map((it, i) => {
          const last = i === items.length - 1;
          const shown = it.label;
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
              {!last && <span aria-hidden="true" className="crumb__sep">›</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
