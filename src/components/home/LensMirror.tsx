"use client";

import * as React from "react";
import Link from "next/link";
import { SampleReading, SectionTitle, Window } from "@/components/site";
import { home, lensLabels, lensOrder, lenses } from "@/content";

const ITEMS = lensOrder.map((id) => lenses[id]);

/** Home: the intention-vs-inference gap, shown as a tabbed sample reading per lens. */
export function LensMirror() {
  const [active, setActive] = React.useState(0);
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const select = (index: number, focus = false) => {
    if (focus) tabRefs.current[index]?.focus();
    setActive(index);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = ITEMS.length - 1;
    const next =
      e.key === "ArrowRight"
        ? active === last ? 0 : active + 1
        : e.key === "ArrowLeft"
          ? active === 0 ? last : active - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    select(next, true);
  };

  const lens = ITEMS[active] ?? ITEMS[0]!;

  return (
    <Window id="lenses" tone="grey" title={home.problem.eyebrow} aria-labelledby="gap-title" className="scroll-mt-24">
      <SectionTitle
        id="gap-title"
        title={home.problem.title}
        body={home.problem.body}
      />

      <div className="mb-4 flex justify-center">
        <div role="tablist" aria-label="Choose a review lens" onKeyDown={onKeyDown} className="tabs">
          {ITEMS.map((l, i) => {
            const selected = i === active;
            return (
              <button
                key={l.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`lens-tab-${l.id}`}
                aria-selected={selected}
                aria-controls="lens-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => select(i)}
                className="tab"
              >
                {l.name}
              </button>
            );
          })}
        </div>
      </div>

      <div id="lens-panel" role="tabpanel" aria-labelledby={`lens-tab-${lens.id}`}>
        <SampleReading
          key={lens.id}
          title={`${lens.name} lens · ${lensLabels.sample}`}
          sources={lens.sample.sources}
          intentLabel={lensLabels.intent}
          intent={lens.sample.intent}
          findingsLabel={lens.sample.findingsLabel}
          findings={lens.sample.findings}
          focusLabel={lensLabels.focus}
          focus={lens.sample.focus}
          note={lensLabels.sampleNote}
        />
        <p className="mt-4 text-center">
          <Link href={lens.href}>
            {lens.teaser} <span aria-hidden="true">→</span>
          </Link>
        </p>
      </div>
    </Window>
  );
}
