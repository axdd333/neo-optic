"use client";

import * as React from "react";
import { FeatureGrid, SectionTitle, Window } from "@/components/site";
import { home } from "@/content";
import type { LensId } from "@/content";

type FilterValue = "all" | LensId;

const FILTERS: Array<{ id: FilterValue; label: string }> = [
  { id: "all", label: "All" },
  { id: "career", label: "Career" },
  { id: "founder", label: "Founder" },
  { id: "visa", label: "Visa" },
  { id: "privacy", label: "Privacy" },
];

/** OG Sample Findings window enhanced with live lens filter controls. */
export function SampleFindingsSection() {
  const [filter, setFilter] = React.useState<FilterValue>("all");
  const all = home.samples.cards;
  const visible = filter === "all" ? all : all.filter((c) => c.lens === filter);

  return (
    <Window
      id="examples"
      tone="grey"
      title={home.samples.intro.eyebrow}
      titleRight={`${visible.length}/${all.length} SHOWN`}
      aria-label={home.samples.intro.title}
    >
      <SectionTitle title={home.samples.intro.title} body={home.samples.intro.body} />

      <div className="filter-strip">
        <div role="group" aria-label="Filter sample findings by lens" className="tabs">
          {FILTERS.map((f) => {
            const count = f.id === "all" ? all.length : all.filter((c) => c.lens === f.id).length;
            return (
              <button
                key={f.id}
                type="button"
                className="tab"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.label} ({count})
              </button>
            );
          })}
        </div>
        <span className="meta">Illustrative sample findings</span>
      </div>

      <FeatureGrid
        columns={3}
        variant="cards"
        cardTone="blue"
        items={visible.map((c) => ({
          eyebrow: c.lensLabel,
          badge: c.verdictLabel,
          title: c.title,
          body: c.body,
          meta: c.source,
        }))}
      />
    </Window>
  );
}
