"use client";

import * as React from "react";
import { m, useReducedMotion } from "motion/react";
import { MOTION_DURATION_S, MOTION_EASE } from "@/lib/motion/tokens";

interface MaskedHeadlineProps {
  lines: Array<{
    text: string;
    accentLastWord?: boolean;
  }>;
  className?: string;
}

export function MaskedHeadline({ lines, className }: MaskedHeadlineProps) {
  const prefersReducedMotion = useReducedMotion();

  const renderLineContent = (line: { text: string; accentLastWord?: boolean }) => {
    if (!line.accentLastWord) return line.text;
    const words = line.text.split(" ");
    const last = words.pop();
    return (
      <>
        {words.join(" ")}{" "}
        <span className="text-optic-sage">{last}</span>
      </>
    );
  };

  if (prefersReducedMotion) {
    return (
      <h1 className={className}>
        {lines.map((line, idx) => (
          <span key={idx} className="block">
            {renderLineContent(line)}
          </span>
        ))}
      </h1>
    );
  }

  return (
    <h1 className={className}>
      {lines.map((line, idx) => (
        <span key={idx} className="block overflow-hidden pb-[0.06em]">
          <m.span
            className="block"
            initial={{ y: "14%", opacity: 0.94 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: MOTION_DURATION_S.editorial,
              ease: MOTION_EASE.enter,
              delay: idx * 0.08,
            }}
          >
            {renderLineContent(line)}
          </m.span>
        </span>
      ))}
    </h1>
  );
}
