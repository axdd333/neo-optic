"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CRTGlow } from "@/components/fx";
import { SpotImage } from "./SpotImage";
import { CopyCommand } from "./CopyCommand";
import { buttonClass } from "./Button";

const HERMES_OPEN_EVENT = "optic:open-hermes-popup";
const STORAGE_KEY = "optic_hermes_popup_dismissed_v051";
const INSTALL_CMD =
  "hermes plugins install https://github.com/tryoptic-cc/optic-hermes && hermes plugins enable optic";
const REPO_URL = "https://github.com/tryoptic-cc/optic-hermes";

/** Trigger the floating Optic for Hermes v0.5.1 Turbo Vision popup from anywhere. */
export function openHermesPopup() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(HERMES_OPEN_EVENT));
  }
}

/**
 * Slim CRT marquee bar tucked directly beneath the OG grey menu bar.
 * WCAG 2.2.2 compliant (hover/focus pause + explicit Pause/Play button).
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
        $ hermes plugins install https://github.com/tryoptic-cc/optic-hermes
      </span>
      <span aria-hidden="true" className="hermes-marquee__sep">
        {"///"}
      </span>
      <Link href="/hermes" className="hermes-marquee__link">
        INSTALL &amp; DETAILS »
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
                $ hermes plugins install https://github.com/tryoptic-cc/optic-hermes
              </span>
              <span className="hermes-marquee__sep">{"///"}</span>
              <span className="hermes-marquee__link">INSTALL &amp; DETAILS »</span>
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
            {paused ? "▶" : "II"}
          </button>
          <button
            type="button"
            className="hermes-marquee__btn"
            onClick={openHermesPopup}
          >
            POPUP
          </button>
          <Link href="/hermes" className="hermes-marquee__btn hermes-marquee__btn--go">
            GET »
          </Link>
        </div>
      </div>
    </div>
  );
}

type PopupTab = "install" | "how" | "cli";

/**
 * Draggable OG Turbo-Vision double-ruled floating bulletin for Optic for Hermes v0.5.1.
 * Dismissing hides it cleanly (zero floating corner dock overlap); re-openable via
 * the marquee [POPUP] button or footer [Hermes v0.5.1] button.
 */
export function HermesPopup() {
  const pathname = usePathname() ?? "/";
  const [popupState, setPopupState] = React.useState<{ open: boolean; manual: boolean }>({
    open: false,
    manual: false,
  });
  const [tab, setTab] = React.useState<PopupTab>("install");
  const [offset, setOffset] = React.useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragRef = React.useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);
  const titleId = React.useId();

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
      setPopupState({ open: true, manual: false });
    }, 1100);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  React.useEffect(() => {
    const onOpen = () => {
      setOffset({ x: 0, y: 0 });
      setPopupState({ open: true, manual: true });
    };
    window.addEventListener(HERMES_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(HERMES_OPEN_EVENT, onOpen);
  }, []);

  const close = React.useCallback(() => {
    setPopupState({ open: false, manual: false });
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // sessionStorage blocked
    }
  }, []);

  const onDragStart = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
  };

  const onDragMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d) return;
    const maxX = Math.max(0, window.innerWidth - 440);
    const maxY = Math.max(0, window.innerHeight - 340);
    setOffset({
      x: Math.min(12, Math.max(-maxX, d.origX + (e.clientX - d.startX))),
      y: Math.min(16, Math.max(-maxY, d.origY + (e.clientY - d.startY))),
    });
  };

  const onDragEnd = () => {
    dragRef.current = null;
  };

  const isVisible = popupState.open && (popupState.manual || !pathname.startsWith("/hermes"));
  if (!isVisible) return null;

  return (
    <aside
      className="win tone-black hermes-extreme hermes-popup"
      role="region"
      aria-labelledby={titleId}
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <CRTGlow />
      <button
        type="button"
        aria-label="Close Optic for Hermes bulletin"
        className="win__close"
        onClick={close}
      >
        [■]
      </button>
      <div id={titleId} className="win__legend">
        ★ OPTIC FOR HERMES · v0.5.1 ★
      </div>
      <div className="win__aside">LIVE</div>

      <div className="win__body stack-2">
        <div
          className="hermes-popup__drag"
          onPointerDown={onDragStart}
          onPointerMove={onDragMove}
          onPointerUp={onDragEnd}
          onPointerCancel={onDragEnd}
        >
          <span>▸▸ RELEASE BULLETIN (DRAG)</span>
          <span>ESC TO CLOSE</span>
        </div>

        <div className="flex items-center gap-3">
          <SpotImage
            name="company-lens"
            tone="black"
            size={128}
            decorative
            className="!h-14 !w-14 shrink-0"
          />
          <div className="min-w-0">
            <p className="hermes-chroma m-0 font-serif text-[22px] leading-tight">
              Optic for Hermes Agent
            </p>
            <p className="m-0 mt-0.5 text-[11.5px] text-[#c0c0c0]">
              Open-source footprint self-audit plugin · Local first.
            </p>
          </div>
        </div>
        <div className="hermes-hazard" aria-hidden="true" />

        <div role="tablist" aria-label="Optic for Hermes details" className="tabs">
          {(
            [
              { id: "install", label: "Install" },
              { id: "how", label: "How it works" },
              { id: "cli", label: "CLI" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className="tab !min-h-[24px] !px-2.5 !py-0.5 !text-[11.5px]"
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "install" && (
          <div className="stack-2">
            <CopyCommand command={INSTALL_CMD} label="Copy Hermes install command" />
            <p className="meta m-0">
              18+ self-audit only. Independent plugin; not affiliated with Nous Research.
            </p>
          </div>
        )}

        {tab === "how" && (
          <ul className="m-0 list-none space-y-1.5 p-0 text-[12px]">
            <li>
              <span className="marker">[01] </span>
              Reads Hermes notes, git identity, repos &amp; archives locally offline.
            </li>
            <li>
              <span className="marker">[02] </span>
              Clears temporary copies before free, key-less public handle checks.
            </li>
            <li>
              <span className="marker">[03] </span>
              Optional local Qwen model runs on your own machine.
            </li>
          </ul>
        )}

        {tab === "cli" && (
          <div className="stack-1">
            <CopyCommand command="hermes optic run" label="Copy hermes optic run" />
            <CopyCommand command="hermes optic setup" label="Copy hermes optic setup" />
            <CopyCommand command="hermes optic forget" label="Copy hermes optic forget" />
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-rule pt-2">
          <div className="flex flex-wrap gap-2">
            <Link href="/hermes" onClick={close} className={buttonClass({ size: "sm" })}>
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
          <button type="button" onClick={close} className="btn btn--ghost btn--sm">
            Dismiss
          </button>
        </div>
      </div>
    </aside>
  );
}
