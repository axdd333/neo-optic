"use client";

import * as React from "react";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "./hooks";

const DEFAULT_GLYPHS = "░▒▓█ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export interface ScrambleTextProps {
  /** Final text. Always present in the DOM for layout, SEO and screen readers. */
  text: string;
  as?: "span" | "p" | "div" | "h1" | "h2" | "h3" | "strong";
  className?: string;
  /** Total decode time in ms. */
  duration?: number;
  glyphs?: string;
}

/**
 * Decodes from random glyphs to the final text once, when it first enters
 * the viewport. The real text keeps its box (it only turns transparent) and
 * the noise is drawn in an aria-hidden overlay, so width never changes.
 * Reduced motion: renders plain text, no effect.
 *
 * Light enough to import directly (no dynamic import) and fully SSR'd.
 */
export function ScrambleText({
  text,
  as = "span",
  className,
  duration = 900,
  glyphs = DEFAULT_GLYPHS,
}: ScrambleTextProps) {
  const hostRef = React.useRef<HTMLElement>(null);
  const overlayRef = React.useRef<HTMLSpanElement>(null);
  const reduced = usePrefersReducedMotion();

  React.useEffect(() => {
    const host = hostRef.current;
    const overlay = overlayRef.current;
    if (reduced || !host || !overlay || typeof IntersectionObserver === "undefined") return;

    let raf = 0;
    let started = false;
    const chars = Array.from(text);
    // Per-character resolve time: left-to-right sweep with a little jitter.
    const resolveAt = chars.map(
      (_, i) => (i / Math.max(1, chars.length)) * 0.72 + Math.random() * 0.28
    );
    const pick = () => glyphs[Math.floor(Math.random() * glyphs.length)] ?? "▒";

    const run = () => {
      host.dataset.scrambling = "true";
      const t0 = performance.now();
      let last = -Infinity;
      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / duration);
        if (now - last > 45 || p >= 1) {
          last = now;
          overlay.textContent = chars
            .map((ch, i) => (p >= (resolveAt[i] ?? 1) || ch.trim() === "" ? ch : pick()))
            .join("");
        }
        if (p < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          overlay.textContent = "";
          delete host.dataset.scrambling;
        }
      };
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (started || !entries.some((e) => e.isIntersecting)) return;
        started = true;
        io.disconnect();
        run();
      },
      { threshold: 0.6 }
    );
    io.observe(host);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      overlay.textContent = "";
      delete host.dataset.scrambling;
    };
  }, [text, duration, glyphs, reduced]);

  return React.createElement(
    as,
    { ref: hostRef, className: cn("scramble", className) },
    <span className="scramble__text">{text}</span>,
    <span ref={overlayRef} className="scramble__overlay" aria-hidden="true" />
  );
}
