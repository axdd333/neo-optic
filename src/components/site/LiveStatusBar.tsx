"use client";

import * as React from "react";
import { openHermesPopup } from "./HermesBroadcast";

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
 * Living OG Turbo-Vision footer status bar:
 * shows real hovered/focused link targets on the left, Hermes v0.5.1 popup trigger
 * and a ticking real local clock on the right.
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
          ? `> ${href}`
          : `> https://tryoptic.cc${href}`;
      }
      const btn = el.closest("button");
      if (btn) {
        const label = btn.getAttribute("aria-label") || btn.textContent?.trim();
        return label ? `> ${label.slice(0, 64)}` : null;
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

  const line = hoverStatus ?? `Ready · ${statusLine}`;

  return (
    <div className="site-footer__status">
      <p className="site-footer__status-live m-0" title={line}>
        {line}
      </p>
      <div className="site-footer__status-right">
        <span>© {new Date().getFullYear()} Optic</span>
        <button
          type="button"
          className="site-footer__status-btn"
          onClick={openHermesPopup}
        >
          [★ Hermes v0.5.1]
        </button>
        <span className="site-footer__clock" aria-label="Local system clock">
          {clock}
        </span>
      </div>
    </div>
  );
}
