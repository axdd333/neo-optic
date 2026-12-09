"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion, useShouldAnimate } from "./hooks";

const VantaFieldCanvas = dynamic(() => import("./VantaFieldCanvas"), {
  ssr: false,
  loading: () => null,
});

export type VantaEffectName = "net" | "dots" | "waves";

export interface VantaFieldProps {
  effect?: VantaEffectName;
  /** Line / dot colour. Keep it close to the background. */
  color?: string;
  /** Secondary colour (DOTS only). */
  color2?: string;
  /** Must equal the surface it sits on (default: blue window). */
  backgroundColor?: string;
  /** Overall layer opacity, 0–1. Default 0.55. */
  opacity?: number;
  /** Extra numeric Vanta options (points, spacing, maxDistance, size …). */
  options?: Record<string, number | boolean>;
  className?: string;
}

/**
 * Quiet animated background (Vanta NET / DOTS / WAVES) for a hero window.
 * Absolutely fills its positioned parent; put it in `Window`'s `backdrop`
 * slot (or `PageHero`'s `background`). Vanta + three@0.134 load only when the
 * box nears the viewport; paused offscreen / in hidden tabs; one static frame
 * under reduced motion; destroyed on unmount.
 */
export function VantaField({
  effect = "net",
  color = "#5b86c2",
  color2,
  backgroundColor = "#3465a4",
  opacity = 0.55,
  options,
  className,
}: VantaFieldProps) {
  const hostRef = React.useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { seen, active } = useShouldAnimate(hostRef, "100px 0px");
  const [ready, setReady] = React.useState(false);
  const onReady = React.useCallback(() => setReady(true), []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={cn("vanta-field fx-fade", className)}
      style={{ opacity: ready ? opacity : 0 }}
    >
      {seen ? (
        <VantaFieldCanvas
          active={active && !reduced}
          backgroundColor={backgroundColor}
          color={color}
          color2={color2}
          effect={effect}
          onReady={onReady}
          options={options}
          reduced={reduced}
        />
      ) : null}
    </div>
  );
}
