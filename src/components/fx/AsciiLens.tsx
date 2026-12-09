"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { cn } from "@/lib/cn";
import { asciiLensFrame } from "./asciiLensFrame";
import { usePrefersReducedMotion, useShouldAnimate } from "./hooks";

const AsciiLensCanvas = dynamic(() => import("./AsciiLensCanvas"), {
  ssr: false,
  loading: () => null,
});

export interface AsciiLensProps {
  /** Width / height of the reserved box. Default 1 (square). */
  aspect?: number;
  /** Characters per row. Default 64. */
  cols?: number;
  /** Glyph colour. Default: the window's link colour (cyan on blue). */
  color?: string;
  /** 0–1. Default 0.9 (set via CSS, so utility classes can override). */
  opacity?: number;
  /** Follow the pointer (desktop only). Default true. */
  followPointer?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Signature element: a slowly turning optical lens (bezel torus, flattened
 * lens with iris rings, pupil, wireframe cage) rendered by three.js through
 * AsciiEffect in the window's colours. three.js loads only when the box
 * nears the viewport; until then (and for no-JS / reduced motion) a static
 * ASCII frame of the same grid is shown, so there is no layout shift.
 */
export function AsciiLens({
  aspect = 1,
  cols = 64,
  color,
  opacity,
  followPointer = true,
  className,
  style,
}: AsciiLensProps) {
  const hostRef = React.useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { seen, active } = useShouldAnimate(hostRef);
  const [live, setLive] = React.useState(false);

  const rows = Math.max(8, Math.round(cols / aspect / 2));
  const frame = React.useMemo(() => asciiLensFrame(cols, rows), [cols, rows]);
  const charW = `calc(100cqw / ${cols})`;
  const onReady = React.useCallback(() => setLive(true), []);

  const showLive = seen && !reduced;

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={cn("fx-frame ascii-lens", className)}
      style={{ aspectRatio: String(aspect), color, opacity, ...style }}
    >
      <pre
        className="ascii-lens__pre fx-fade"
        style={{
          fontSize: `calc(${charW} / 0.6)`,
          lineHeight: `calc(${charW} * 2)`,
          opacity: live && showLive ? 0 : 1,
        }}
      >
        {frame}
      </pre>
      {showLive ? (
        <AsciiLensCanvas
          active={active}
          cols={cols}
          followPointer={followPointer}
          onReady={onReady}
          visible={live}
        />
      ) : null}
    </div>
  );
}
