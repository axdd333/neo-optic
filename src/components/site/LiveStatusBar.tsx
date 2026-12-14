"use client";

import * as React from "react";
import { openHermesPopup } from "./HermesBroadcast";
import { PixelTerminal } from "./PixelIcons";

export interface LiveStatusBarProps {
  statusLine: string;
}

function formatNow() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

/**
 * Recessed Win95 / Netscape multi-pane bottom status bar:
 * - Left pane tracks hovered/focused links & buttons in real time (just like Netscape 4!)
 * - Middle panes show real legal/privacy boundaries + clickable Hermes v0.5.1 launcher
 * - Right recessed tray shows the real local system clock ticking every second
 */
export function LiveStatusBar({ statusLine }: LiveStatusBarProps) {
  const [hoverStatus, setHoverStatus] = React.useState<string | null>(null);
  const [clock, setClock] = React.useState<string>("--:--:--");

  React.useEffect(() => {
    const first = window.setTimeout(() => setClock(formatNow()), 0);
    const id = window.setInterval(() => setClock(formatNow()), 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  React.useEffect(() => {
    const describe = (el: EventTarget | null): string | null => {
      if (!(el instanceof Element)) return null;
      const anchor = el.closest("a[href]");
      if (anchor) {
        const href = anchor.getAttribute("href") ?? "";
        return href.startsWith("http") || href.startsWith("mailto:")
          ? `Shortcut: ${href}`
          : `https://tryoptic.cc${href}`;
      }
      const btn = el.closest("button");
      if (btn) {
        const label = btn.getAttribute("aria-label") || btn.textContent?.trim();
        return label ? `Action: ${label.slice(0, 64)}` : null;
      }
      return null;
    };

    const onEnter = (e: Event) => {
      const next = describe(e.target);
      if (next) setHoverStatus(next);
    };
    const onLeave = (e: Event) => {
      if (e.target instanceof Element && e.target.closest("a[href], button")) {
        setHoverStatus(null);
      }
    };

    document.addEventListener("mouseover", onEnter, { passive: true });
    document.addEventListener("mouseout", onLeave, { passive: true });
    document.addEventListener("focusin", onEnter);
    document.addEventListener("focusout", onLeave);
    return () => {
      document.removeEventListener("mouseover", onEnter);
      document.removeEventListener("mouseout", onLeave);
      document.removeEventListener("focusin", onEnter);
      document.removeEventListener("focusout", onLeave);
    };
  }, []);

  const status = hoverStatus ?? `Document: Done · ${statusLine}`;

  return (
    <div className="statusbar">
      <div className="container-page statusbar__inner">
        <span className="statusbar__pane statusbar__pane--grow" title={status}>
          {status}
        </span>
        <span className="statusbar__pane">© {new Date().getFullYear()} Optic</span>
        <span className="statusbar__pane">18+ Self-Audit Only</span>
        <button
          type="button"
          className="statusbar__pane statusbar__pane--btn"
          onClick={openHermesPopup}
        >
          <PixelTerminal size={12} />
          <span>Hermes v0.5.1</span>
        </button>
        <span className="statusbar__pane statusbar__clock" aria-label="Local system clock">
          {clock}
        </span>
      </div>
    </div>
  );
}
