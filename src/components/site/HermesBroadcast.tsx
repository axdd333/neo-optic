"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SpotImage } from "./SpotImage";
import { CopyCommand } from "./CopyCommand";
import { PixelTerminal } from "./PixelIcons";
import { buttonClass } from "./Button";

const HERMES_OPEN_EVENT = "optic:open-hermes-popup";
const STORAGE_KEY = "optic_hermes_popup_dismissed_v051";
const INSTALL_CMD =
  "hermes plugins install https://github.com/axdd333/optic-hermes && hermes plugins enable optic";
const REPO_URL = "https://github.com/axdd333/optic-hermes";

/** Trigger the floating Optic for Hermes v0.5.1 bulletin popup from anywhere. */
export function openHermesPopup() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(HERMES_OPEN_EVENT));
  }
}

/**
 * Full-width late-90s phosphor CRT marquee bar advertising Optic for Hermes v0.5.1.
 * Follows WCAG 2.2.2 (visible keyboard-accessible Pause/Play toggle + hover/focus pause)
 * and WCAG 2.3.1 (slow stepped indicator, never >3 flashes/sec).
 */
export function HermesMarquee() {
  const [paused, setPaused] = React.useState(false);

  const segment = (
    <span className="hermes-marquee__segment">
      <span>
        OPTIC FOR HERMES{" "}
        <strong className="text-[#ffff55]">v0.5.1 IS LIVE</strong>
      </span>
      <span aria-hidden="true" className="hermes-marquee__sep">
        {"///"}
      </span>
      <span>Open-source footprint self-audit plugin for Hermes Agent (Nous Research)</span>
      <span aria-hidden="true" className="hermes-marquee__sep">
        {"///"}
      </span>
      <span>Local-first offline scan + optional on-device Qwen reads</span>
      <span aria-hidden="true" className="hermes-marquee__sep">
        {"///"}
      </span>
      <span className="hermes-marquee__cmd">
        $ hermes plugins install https://github.com/axdd333/optic-hermes
      </span>
      <span aria-hidden="true" className="hermes-marquee__sep">
        {"///"}
      </span>
      <Link href="/hermes" className="hermes-marquee__link">
        READ RELEASE NOTES &amp; INSTALL »
      </Link>
    </span>
  );

  return (
    <div
      className="hermes-marquee"
      data-paused={paused ? "true" : "false"}
      role="region"
      aria-label="Optic for Hermes v0.5.1 release ticker"
    >
      <div className="container-page hermes-marquee__inner">
        <span className="hermes-marquee__tag">
          <span aria-hidden="true" className="hermes-marquee__dot" />
          NEW · v0.5.1
        </span>

        <div className="hermes-marquee__viewport">
          <div className="hermes-marquee__track">
            {segment}
            <span aria-hidden="true" className="hermes-marquee__segment">
              <span>
                OPTIC FOR HERMES{" "}
                <strong className="text-[#ffff55]">v0.5.1 IS LIVE</strong>
              </span>
              <span className="hermes-marquee__sep">{"///"}</span>
              <span>Open-source footprint self-audit plugin for Hermes Agent (Nous Research)</span>
              <span className="hermes-marquee__sep">{"///"}</span>
              <span>Local-first offline scan + optional on-device Qwen reads</span>
              <span className="hermes-marquee__sep">{"///"}</span>
              <span className="hermes-marquee__cmd">
                $ hermes plugins install https://github.com/axdd333/optic-hermes
              </span>
              <span className="hermes-marquee__sep">{"///"}</span>
              <span className="hermes-marquee__link">READ RELEASE NOTES &amp; INSTALL »</span>
            </span>
          </div>
        </div>

        <div className="hermes-marquee__controls">
          <button
            type="button"
            className="hermes-marquee__btn"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume Hermes ticker" : "Pause Hermes ticker"}
          >
            {paused ? "▶ PLAY" : "II PAUSE"}
          </button>
          <button
            type="button"
            className="hermes-marquee__btn"
            onClick={openHermesPopup}
          >
            BULLETIN
          </button>
          <Link href="/hermes" className="hermes-marquee__btn hermes-marquee__btn--go">
            GET PLUGIN »
          </Link>
        </div>
      </div>
    </div>
  );
}

type PopupTab = "install" | "how" | "commands";

/**
 * Draggable late-90s Windows 98 floating release bulletin for Optic for Hermes v0.5.1.
 * Non-modal (page stays fully interactive); minimizes to a corner taskbar pill or closes.
 */
export function HermesPopup() {
  const pathname = usePathname() ?? "/";
  const [popupState, setPopupState] = React.useState<{
    mode: "open" | "minimized" | "closed";
    manual: boolean;
  }>({ mode: "minimized", manual: false });
  const [tab, setTab] = React.useState<PopupTab>("install");
  const [offset, setOffset] = React.useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragRef = React.useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);
  const titleId = React.useId();

  // Auto-open once per session on non-/hermes routes via timer callback.
  React.useEffect(() => {
    if (pathname.startsWith("/hermes")) return;
    let dismissed = false;
    try {
      dismissed = Boolean(window.sessionStorage.getItem(STORAGE_KEY));
    } catch {
      dismissed = false;
    }
    if (dismissed) return;
    const timer = window.setTimeout(() => {
      setPopupState({ mode: "open", manual: false });
    }, 900);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  // Listen for global open requests from header, marquee, or status bar.
  React.useEffect(() => {
    const onOpen = () => {
      setOffset({ x: 0, y: 0 });
      setPopupState({ mode: "open", manual: true });
    };
    window.addEventListener(HERMES_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(HERMES_OPEN_EVENT, onOpen);
  }, []);

  const dismiss = React.useCallback((next: "minimized" | "closed") => {
    setPopupState({ mode: next, manual: false });
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // sessionStorage blocked
    }
  }, []);

  const onBarPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
  };

  const onBarPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    const maxX = Math.max(0, window.innerWidth - 420);
    const maxY = Math.max(0, window.innerHeight - 360);
    setOffset({
      x: Math.min(12, Math.max(-maxX, d.origX + dx)),
      y: Math.min(20, Math.max(-maxY, d.origY + dy)),
    });
  };

  const onBarPointerUp = () => {
    dragRef.current = null;
  };

  const isVisible =
    popupState.mode === "open" && (popupState.manual || !pathname.startsWith("/hermes"));

  if (!isVisible) {
    return (
      <button
        type="button"
        className="hermes-dock"
        onClick={() => {
          setOffset({ x: 0, y: 0 });
          setPopupState({ mode: "open", manual: true });
        }}
        aria-label="Open Optic for Hermes v0.5.1 release bulletin"
      >
        <PixelTerminal size={13} />
        <span>★ OPTIC FOR HERMES v0.5.1</span>
      </button>
    );
  }

  return (
    <aside
      className="hermes-popup"
      role="region"
      aria-labelledby={titleId}
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      onKeyDown={(e) => {
        if (e.key === "Escape") dismiss("minimized");
      }}
    >
      <div
        className="hermes-popup__bar"
        onPointerDown={onBarPointerDown}
        onPointerMove={onBarPointerMove}
        onPointerUp={onBarPointerUp}
        onPointerCancel={onBarPointerUp}
      >
        <h2 id={titleId} className="hermes-popup__title">
          <PixelTerminal size={13} />
          <span>OPTIC_HERMES_v0.5.1.EXE — Release Bulletin</span>
        </h2>
        <div className="hermes-popup__winbtns">
          <button
            type="button"
            className="hermes-popup__winbtn"
            aria-label="Minimize Optic for Hermes bulletin"
            onClick={() => dismiss("minimized")}
          >
            _
          </button>
          <button
            type="button"
            className="hermes-popup__winbtn"
            aria-label="Close Optic for Hermes bulletin"
            onClick={() => dismiss("closed")}
          >
            ×
          </button>
        </div>
      </div>

      <div className="hermes-popup__banner">
        <SpotImage
          name="company-lens"
          tone="black"
          size={128}
          decorative
          className="!h-14 !w-14 shrink-0"
        />
        <div className="min-w-0">
          <span className="inline-block bg-[#aa0000] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#ffff55]">
            AVAILABLE NOW · v0.5.1
          </span>
          <p className="mt-1 font-serif text-[17px] font-bold leading-tight text-[#00ff66]">
            Optic for Hermes Agent
          </p>
          <p className="mt-0.5 font-mono text-[10.5px] text-[#bfe8cb]">
            Open-source footprint self-audit plugin. Local first.
          </p>
        </div>
      </div>

      <div className="hermes-popup__body">
        <div role="tablist" aria-label="Optic for Hermes details" className="hermes-popup__tabs">
          {(
            [
              { id: "install", label: "Install" },
              { id: "how", label: "How it works" },
              { id: "commands", label: "CLI" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className="hermes-popup__tab"
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="hermes-popup__pane">
          {tab === "install" && (
            <div className="stack-2">
              <p className="m-0">
                Run Optic&apos;s Career, Founder, Visa &amp; Privacy lenses directly inside{" "}
                <strong>Hermes Agent</strong> (by Nous Research):
              </p>
              <CopyCommand command={INSTALL_CMD} label="Copy Hermes install command" />
              <p className="m-0 font-mono text-[10.5px] text-[#404040]">
                18+ self-audit only. Independent plugin; not affiliated with Nous Research.
              </p>
            </div>
          )}

          {tab === "how" && (
            <ul className="hermes-popup__list">
              <li>
                <strong>[1] Offline local read:</strong> Inspects Hermes notes, git identity, local repos, resume &amp; archives with network blocked in code.
              </li>
              <li>
                <strong>[2] Clean public checks:</strong> Clears temporary copies before checking confirmed public handles on free, key-less sources.
              </li>
              <li>
                <strong>[3] On-device Qwen model:</strong> Optional local model produces generous &amp; skeptical reads on your own computer.
              </li>
            </ul>
          )}

          {tab === "commands" && (
            <div className="stack-1 font-mono text-[11px]">
              <CopyCommand command="hermes optic run" label="Copy hermes optic run" />
              <CopyCommand command="hermes optic setup" label="Copy hermes optic setup" />
              <CopyCommand command="hermes optic forget" label="Copy hermes optic forget" />
            </div>
          )}
        </div>

        <div className="hermes-popup__foot">
          <div className="flex flex-wrap gap-1.5">
            <Link
              href="/hermes"
              onClick={() => dismiss("minimized")}
              className={buttonClass({ size: "sm" })}
            >
              Open /hermes »
            </Link>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass({ variant: "secondary", size: "sm" })}
            >
              GitHub ↗
            </a>
          </div>
          <button
            type="button"
            className={buttonClass({ variant: "secondary", size: "sm" })}
            onClick={() => dismiss("minimized")}
          >
            Hide
          </button>
        </div>
      </div>
    </aside>
  );
}
