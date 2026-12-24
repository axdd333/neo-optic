"use client";

import { useRef, useState, type ReactNode } from "react";

type View = "normal" | "closed" | "minimized" | "zoomed";

export function AquaWindow({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const [view, setView] = useState<View>("normal");
  const frame = useRef<HTMLElement>(null);
  function change(next: View) {
    setView(view === next ? "normal" : next);
    if (view === "closed" || next === "closed") {
      requestAnimationFrame(() => frame.current?.querySelector("button")?.focus({ preventScroll: true }));
    }
  }
  const expanded = view === "normal" || view === "zoomed";
  return (
    <section id={id} ref={frame} aria-label={title} className="aqua-window" data-view={view}>
      {view === "closed" ? (
        <button type="button" className="restore-window" onClick={() => change("normal")}>
          Reopen {title}
        </button>
      ) : (
        <div className="aqua-bar">
          <div className="lights">
            <button type="button" aria-label="Close window" onClick={() => change("closed")}>×</button>
            <button type="button" aria-label={expanded ? "Minimize window" : "Restore window"}
              aria-expanded={expanded} aria-controls={id + "-body"} onClick={() => change("minimized")}>−</button>
            <button type="button" aria-label="Zoom window" aria-pressed={view === "zoomed"}
              onClick={() => change("zoomed")}>+</button>
          </div>
          <span className="window-title">{title}</span>
        </div>
      )}
      <div id={id + "-body"} hidden={!expanded}>{children}</div>
    </section>
  );
}
