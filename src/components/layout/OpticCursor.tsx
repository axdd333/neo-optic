"use client";

import * as React from "react";
import {
  AnimatePresence,
  m,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";
import { useCursor, type CursorVariant } from "./CursorProvider";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], [role="slider"], summary, label';
const TEXT_INPUT_SELECTOR =
  'input[type="text"], input[type="email"], input[type="search"], input[type="url"], textarea, select, [contenteditable="true"]';

export function OpticCursor() {
  const prefersReducedMotion = useReducedMotion();
  const { variant, label, setVariant, setLabel } = useCursor();
  const [enabled, setEnabled] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const [clicking, setClicking] = React.useState(false);
  const [clickPulseId, setClickPulseId] = React.useState(0);

  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);

  const x = useSpring(pointerX, { stiffness: 520, damping: 44, mass: 0.28 });
  const y = useSpring(pointerY, { stiffness: 520, damping: 44, mass: 0.28 });

  const trailX = useSpring(pointerX, { stiffness: 260, damping: 32, mass: 0.5 });
  const trailY = useSpring(pointerY, { stiffness: 260, damping: 32, mass: 0.5 });

  React.useEffect(() => {
    if (prefersReducedMotion) return;

    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const syncCapability = () => setEnabled(mq.matches);
    syncCapability();
    mq.addEventListener("change", syncCapability);
    return () => mq.removeEventListener("change", syncCapability);
  }, [prefersReducedMotion]);

  React.useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove("optic-cursor-active");
      return;
    }

    document.documentElement.classList.add("optic-cursor-active");

    const resolveTarget = (
      target: EventTarget | null
    ): { v: CursorVariant; lbl: string | null } => {
      if (!(target instanceof Element)) return { v: "default", lbl: null };

      if (target.closest(TEXT_INPUT_SELECTOR)) {
        return { v: "text", lbl: null };
      }

      const labeled = target.closest<HTMLElement>("[data-cursor-label]");
      const explicitLabel = labeled?.dataset.cursorLabel ?? null;

      const explicit = target.closest<HTMLElement>("[data-cursor]");
      if (explicit) {
        const val = explicit.dataset.cursor as CursorVariant | undefined;
        if (val) return { v: val, lbl: explicitLabel };
      }

      if (target.closest(INTERACTIVE_SELECTOR)) {
        return { v: "interactive", lbl: explicitLabel };
      }

      return { v: "default", lbl: null };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerX.set(e.clientX);
      pointerY.set(e.clientY);
      setVisible(true);
      const next = resolveTarget(e.target);
      setVariant(next.v);
      setLabel(next.lbl);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      setClicking(true);
      setClickPulseId((id) => id + 1);
    };

    const onPointerUp = () => {
      setClicking(false);
    };

    const onMouseLeave = () => {
      setVisible(false);
      setVariant("hidden");
      setLabel(null);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onMouseLeave);

    return () => {
      document.documentElement.classList.remove("optic-cursor-active");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [enabled, pointerX, pointerY, setVariant, setLabel]);

  if (!enabled || prefersReducedMotion) return null;

  const isHidden = !visible || variant === "hidden" || variant === "text";
  const ringSize =
    variant === "lens"
      ? 42
      : variant === "button"
        ? 34
        : variant === "interactive"
          ? 30
          : variant === "drag"
            ? 28
            : 22;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
    >
      {/* Trailing Sage Secondary Indicator */}
      <m.div
        style={{ x: trailX, y: trailY }}
        animate={{ opacity: isHidden ? 0 : variant === "lens" ? 0.9 : 0.45 }}
        transition={{ duration: 0.16 }}
        className="fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full border border-optic-sage/70"
      />

      {/* Primary Optical Reticle */}
      <m.div
        style={{ x, y }}
        animate={{
          opacity: isHidden ? 0 : 1,
          scale: clicking ? 0.8 : 1,
        }}
        transition={{ duration: 0.12, ease: [0.22, 0.61, 0.36, 1] }}
        className="fixed left-0 top-0 flex items-center justify-center"
      >
        <m.div
          animate={{
            width: ringSize,
            height: ringSize,
            borderRadius: variant === "button" ? 8 : 999,
            borderColor:
              variant === "lens" ||
              variant === "interactive" ||
              variant === "button"
                ? "rgba(111, 143, 127, 0.8)"
                : "rgba(247, 246, 242, 0.42)",
          }}
          transition={{ duration: 0.16, ease: [0.2, 0.7, 0.2, 1] }}
          className="relative -translate-x-1/2 -translate-y-1/2 border"
        >
          <span className="absolute -top-1 left-1/2 h-1 w-px -translate-x-1/2 bg-fg-primary/50" />
          <span className="absolute -bottom-1 left-1/2 h-1 w-px -translate-x-1/2 bg-fg-primary/50" />
          <span className="absolute -left-1 top-1/2 h-px w-1 -translate-y-1/2 bg-fg-primary/50" />
          <span className="absolute -right-1 top-1/2 h-px w-1 -translate-y-1/2 bg-fg-primary/50" />

          {variant === "lens" && (
            <>
              <span className="absolute bottom-1.5 left-1/2 top-1.5 w-px -translate-x-1/2 bg-optic-sage/55" />
              <span className="absolute left-1.5 right-1.5 top-1/2 h-px -translate-y-1/2 bg-optic-sage/55" />
            </>
          )}
        </m.div>

        {/* Central Optical Dot */}
        <m.span
          animate={{
            scale: variant === "button" ? 0.7 : 1,
            backgroundColor:
              variant === "lens" || variant === "drag" ? "#6F8F7F" : "#F7F6F2",
          }}
          transition={{ duration: 0.12 }}
          className="fixed left-0 top-0 h-[3.5px] w-[3.5px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        />

        {/* Contextual Label (INSPECT / PLAY / SIGNAL) */}
        <AnimatePresence>
          {!isHidden && label && (
            <m.span
              key={label}
              initial={{ opacity: 0, x: 14, y: 12 }}
              animate={{ opacity: 1, x: 18, y: 14 }}
              exit={{ opacity: 0, x: 14, y: 12 }}
              transition={{ duration: 0.14 }}
              className="fixed left-0 top-0 whitespace-nowrap rounded-[4px] border border-optic-sage/40 bg-optic-obsidian/90 px-1.5 py-0.5 font-mono text-[9.5px] tracking-[0.1em] text-optic-sage"
            >
              {label}
            </m.span>
          )}
        </AnimatePresence>

        {/* Click Expansion Ring */}
        {clickPulseId > 0 && (
          <m.span
            key={clickPulseId}
            initial={{ scale: 0.6, opacity: 0.75 }}
            animate={{ scale: 2.1, opacity: 0 }}
            transition={{ duration: 0.38, ease: "easeOut" }}
            className="fixed left-0 top-0 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-optic-sage"
          />
        )}
      </m.div>
    </div>
  );
}
