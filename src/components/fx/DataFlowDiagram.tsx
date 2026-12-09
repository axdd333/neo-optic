"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion, useShouldAnimate } from "./hooks";

const DataFlowDiagramSvg = dynamic(() => import("./DataFlowDiagramSvg"), {
  ssr: false,
  loading: () => null,
});

export interface DataFlowLabels {
  browser: string;
  analysis: string;
  /** Exactly five stages; the last one is the approval gate. */
  stages: [string, string, string, string, string];
  wire: string;
  dropped: string;
  retained: string;
}

export const DEFAULT_DATAFLOW_LABELS: DataFlowLabels = {
  browser: "Your device",
  analysis: "Optic's review",
  stages: ["Your posts", "Read here", "DMs stay", "Names hidden", "You approve"],
  wire: "Only what you approve",
  dropped: "Private messages stay behind",
  retained: "Nothing is kept",
};

export interface DataFlowDiagramProps {
  labels?: Partial<DataFlowLabels>;
  /** Short visible caption under the diagram. */
  caption?: string;
  /** Long text alternative read by screen readers. */
  description?: string;
  className?: string;
}

const DEFAULT_DESCRIPTION =
  "Diagram: your posts are read on your own device. Private messages stay behind and never leave it. Names and contact details are hidden, then the excerpt waits for you. Only what you approve is sent for review, and nothing is kept afterward.";

/**
 * Animated SVG of the data boundary (for /trust and the home privacy
 * section). Packets flow left→right; private messages fall out at "drop DMs";
 * posts turn into excerpt with names hiddens; nothing crosses until the approve gate
 * opens. Stacks vertically below 720px. Pauses offscreen; static frame under
 * reduced motion. The text alternative and legend are server-rendered.
 */
export function DataFlowDiagram({
  labels,
  caption,
  description = DEFAULT_DESCRIPTION,
  className,
}: DataFlowDiagramProps) {
  const frameRef = React.useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { seen, active } = useShouldAnimate(frameRef, "100px 0px");
  const merged = { ...DEFAULT_DATAFLOW_LABELS, ...labels };
  const descId = React.useId();

  return (
    <figure className={cn("dataflow", className)} aria-describedby={descId}>
      <p id={descId} className="sr-only">
        {description}
      </p>
      <div ref={frameRef} className="fx-frame dataflow__frame">
        {seen ? (
          <DataFlowDiagramSvg active={active && !reduced} labels={merged} />
        ) : null}
      </div>
      <div className="dataflow__legend meta" aria-hidden="true">
        <span>
          <span style={{ color: "var(--link)" }}>■</span> post
        </span>
        <span>
          <span style={{ color: "var(--accent)" }}>◆</span> private message
        </span>
        <span>
          <span style={{ color: "var(--ink)" }}>▬</span> excerpt with names hidden
        </span>
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
