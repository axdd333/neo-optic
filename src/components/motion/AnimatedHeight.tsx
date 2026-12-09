"use client";

import type { ReactNode } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { MOTION_DURATION_S, MOTION_EASE } from "@/lib/motion/tokens";

export function AnimatedHeight({
  children,
  stateKey,
  className,
}: {
  children: ReactNode;
  stateKey: string;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={className}>
      <AnimatePresence mode="wait" initial={false}>
        <m.div
          key={stateKey}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{
            duration: MOTION_DURATION_S.standard,
            ease: MOTION_EASE.standard,
          }}
        >
          {children}
        </m.div>
      </AnimatePresence>
    </div>
  );
}
