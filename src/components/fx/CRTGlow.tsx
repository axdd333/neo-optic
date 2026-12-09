import { cn } from "@/lib/cn";

/**
 * Very faint scanlines + vignette + a slow refresh band, CSS only.
 * Place as the first child of a `Window` (which is position:relative).
 * It sits *behind* the window body (z-index 0 vs 1), so it only tints the
 * background and never lowers text contrast. The band is removed under
 * prefers-reduced-motion.
 */
export function CRTGlow({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("crt", className)} />;
}
