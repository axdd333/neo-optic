import * as React from "react";
import { cn } from "@/lib/cn";

/**
 * The page's <main>: centred 1088px column on the desk, windows stacked on
 * an 8px rhythm (48px mobile / 64px desktop). Carries the skip-link target.
 */
export function SiteMain({ className, children, ...rest }: React.HTMLAttributes<HTMLElement>) {
  return (
    <main id="main-content" tabIndex={-1} className={cn("site-main", className)} {...rest}>
      {children}
    </main>
  );
}
