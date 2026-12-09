"use client";

import * as React from "react";

/** Device-pixel-ratio cap for every effect canvas. */
export const MAX_DPR = 1.5;

export function cappedDpr(): number {
  if (typeof window === "undefined") return 1;
  return Math.min(window.devicePixelRatio || 1, MAX_DPR);
}

/* ── prefers-reduced-motion ─────────────────────────────────────────────── */
const RM_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia(RM_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/** True when the user asked for reduced motion. `false` during SSR. */
export function usePrefersReducedMotion(): boolean {
  return React.useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(RM_QUERY).matches,
    () => false
  );
}

/* ── document visibility ────────────────────────────────────────────────── */
function subscribeVisibility(cb: () => void) {
  document.addEventListener("visibilitychange", cb);
  return () => document.removeEventListener("visibilitychange", cb);
}

/** False while the tab is hidden. */
export function usePageVisible(): boolean {
  return React.useSyncExternalStore(
    subscribeVisibility,
    () => document.visibilityState !== "hidden",
    () => true
  );
}

/* ── viewport presence ──────────────────────────────────────────────────── */
export interface InViewState {
  /** Has been near the viewport at least once (use to lazy-mount). */
  seen: boolean;
  /** Is near the viewport right now (use to pause). */
  visible: boolean;
}

/**
 * Observe an element against the viewport. `rootMargin` pre-warms effects a
 * little before they scroll in so the swap from fallback is not visible.
 */
export function useInView<T extends Element>(
  ref: React.RefObject<T | null>,
  rootMargin = "200px 0px"
): InViewState {
  const [state, setState] = React.useState<InViewState>({ seen: false, visible: false });

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      // Very old browsers: just run.
      const id = window.setTimeout(() => setState({ seen: true, visible: true }), 0);
      return () => window.clearTimeout(id);
    }
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;
        const visible = entry.isIntersecting;
        setState((prev) =>
          prev.visible === visible && (prev.seen || !visible)
            ? prev
            : { seen: prev.seen || visible, visible }
        );
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);

  return state;
}

/** Visible in viewport AND tab visible. */
export function useShouldAnimate<T extends Element>(
  ref: React.RefObject<T | null>,
  rootMargin?: string
) {
  const view = useInView(ref, rootMargin);
  const pageVisible = usePageVisible();
  return { seen: view.seen, active: view.visible && pageVisible };
}

/** Keep the latest value in a ref for use inside rAF loops. */
export function useLatest<T>(value: T) {
  const ref = React.useRef(value);
  React.useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref;
}
