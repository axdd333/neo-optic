"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion, useShouldAnimate } from "./hooks";

const DitherWordmarkCanvas = dynamic(() => import("./DitherWordmarkCanvas"), {
  ssr: false,
  loading: () => null,
});

export interface DitherWordmarkProps {
  text?: string;
  /** Ink colour of the dithered glyphs. Default window blue. */
  color?: string;
  /** Size of one dither cell in CSS px. Default 3. */
  cell?: number;
  className?: string;
}

/**
 * The big Times "Optic" wordmark, re-drawn as an 8×8 Bayer ordered dither
 * that shimmers very slowly and brightens under the pointer like a lens.
 * The Times text is the SSR fallback and reserves the box; the canvas is
 * aria-hidden and screen readers get a visually-hidden copy of the text.
 */
export function DitherWordmark({
  text = "Optic",
  color = "#3465a4",
  cell = 3,
  className,
}: DitherWordmarkProps) {
  const hostRef = React.useRef<HTMLDivElement>(null);
  const textRef = React.useRef<HTMLSpanElement>(null);
  const reduced = usePrefersReducedMotion();
  const { seen, active } = useShouldAnimate(hostRef, "150px 0px");
  const [ready, setReady] = React.useState(false);
  const onReady = React.useCallback(() => setReady(true), []);

  return (
    <div ref={hostRef} className={cn("dither-wordmark", className)} style={{ color }}>
      <span className="sr-only">{text}</span>
      <span
        ref={textRef}
        aria-hidden="true"
        className="dither-wordmark__fallback fx-fade"
        style={{ opacity: ready ? 0 : 1 }}
      >
        {text}
      </span>
      {seen ? (
        <DitherWordmarkCanvas
          active={active && !reduced}
          cell={cell}
          color={color}
          onReady={onReady}
          reduced={reduced}
          text={text}
          textRef={textRef}
          visible={ready}
        />
      ) : null}
    </div>
  );
}
