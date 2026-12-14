"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { buttonClass } from "./Button";
import { HermesMarquee } from "./HermesBroadcast";
import type { LinkItem, NavItem } from "./types";

export const DEFAULT_NAV: NavItem[] = [
  { text: "How it works", href: "/product" },
  {
    text: "Lenses",
    href: "/lenses/career",
    children: [
      { text: "Career", href: "/lenses/career" },
      { text: "Founder", href: "/lenses/founder" },
      { text: "Visa", href: "/lenses/visa" },
      { text: "Privacy", href: "/lenses/privacy" },
    ],
  },
  { text: "Hermes", href: "/hermes" },
  { text: "Trust", href: "/trust" },
  { text: "Partners", href: "/partners" },
  { text: "Company", href: "/company" },
];

export const DEFAULT_NAV_CTA: LinkItem = { text: "Join the waitlist", href: "/#join" };

export interface SiteHeaderProps {
  items?: NavItem[];
  cta?: LinkItem;
  brand?: string;
}

function Hot({ text }: { text: string }) {
  return (
    <>
      <span className="hotkey">{text.charAt(0)}</span>
      {text.slice(1)}
    </>
  );
}

const isActive = (pathname: string, href: string) =>
  href !== "/" && (pathname === href || pathname.startsWith(`${href}/`));

function useJoinClick(href: string) {
  return React.useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      const hash = href.includes("#") ? href.slice(href.indexOf("#") + 1) : "";
      if (!hash) return;
      const target = document.getElementById(hash);
      if (!target) return;
      e.preventDefault();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", `#${hash}`);
      const field = target.querySelector<HTMLElement>("input, textarea, select");
      window.setTimeout(() => (field ?? target).focus({ preventScroll: true }), reduce ? 0 : 450);
    },
    [href]
  );
}

/**
 * OG Grey Turbo-Vision menu bar with live CRT toggle + docked Optic for Hermes v0.5.1 marquee.
 */
export function SiteHeader({
  items = DEFAULT_NAV,
  cta = DEFAULT_NAV_CTA,
  brand = "Optic",
}: SiteHeaderProps) {
  const pathname = usePathname() ?? "/";
  const baseId = React.useId();

  const [menu, setMenu] = React.useState<{ id: string; path: string } | null>(null);
  const [mobile, setMobile] = React.useState<string | null>(null);
  const [crtOn, setCrtOn] = React.useState(true);
  const openId = menu?.path === pathname ? menu.id : null;
  const mobileOpen = mobile === pathname;

  const focusFirst = React.useRef(false);
  const menuRefs = React.useRef<Record<string, HTMLUListElement | null>>({});
  const buttonRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const onJoin = useJoinClick(cta.href);

  React.useEffect(() => {
    document.documentElement.dataset.crt = crtOn ? "on" : "off";
  }, [crtOn]);

  const close = React.useCallback((returnFocus?: string) => {
    setMenu(null);
    if (returnFocus) buttonRefs.current[returnFocus]?.focus();
  }, []);

  React.useEffect(() => {
    if (!openId) return;
    const onDown = (e: PointerEvent) => {
      const list = menuRefs.current[openId];
      const btn = buttonRefs.current[openId];
      const t = e.target as Node;
      if (!list?.contains(t) && !btn?.contains(t)) setMenu(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [openId]);

  React.useEffect(() => {
    if (!openId || !focusFirst.current) return;
    focusFirst.current = false;
    menuRefs.current[openId]?.querySelector<HTMLAnchorElement>("a")?.focus();
  }, [openId]);

  React.useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobile(null);
        document.getElementById(`${baseId}-toggle`)?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen, baseId]);

  const onMenuKey = (id: string) => (e: React.KeyboardEvent<HTMLUListElement>) => {
    const links = Array.from(e.currentTarget.querySelectorAll<HTMLAnchorElement>("a"));
    const i = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === "Escape") {
      e.preventDefault();
      close(id);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      links[(i + 1) % links.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      links[(i - 1 + links.length) % links.length]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      links[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      links[links.length - 1]?.focus();
    }
  };

  return (
    <header className="menubar">
      <div className="container-page menubar__inner">
        <Link href="/" className="menubar__brand" aria-label={`${brand} home`}>
          <span aria-hidden="true" className="menubar__sys">
            ≡
          </span>
          <span className="menubar__word">{brand}</span>
        </Link>

        <nav aria-label="Primary" className="menubar__nav">
          <ul className="menubar__list">
            {items.map((item, idx) => {
              const id = `m${idx}`;
              const active =
                isActive(pathname, item.href) ||
                item.children?.some((c) => isActive(pathname, c.href));
              if (!item.children?.length) {
                const isHermes = item.href === "/hermes";
                return (
                  <li key={item.href} className="menubar__item">
                    <Link
                      href={item.href}
                      className="menubar__link"
                      aria-current={active ? "page" : undefined}
                    >
                      <span>
                        <Hot text={item.text} />
                      </span>
                      {isHermes ? <span className="menubar__tag">v0.5.1</span> : null}
                    </Link>
                  </li>
                );
              }
              const open = openId === id;
              const listId = `${baseId}-${id}`;
              return (
                <li
                  key={item.href}
                  className="menubar__item"
                  onBlur={(e) => {
                    if (open && !e.currentTarget.contains(e.relatedTarget as Node | null))
                      setMenu(null);
                  }}
                >
                  <button
                    ref={(el) => {
                      buttonRefs.current[id] = el;
                    }}
                    type="button"
                    className="menubar__link"
                    aria-expanded={open}
                    aria-controls={listId}
                    data-active={active || undefined}
                    onClick={() => setMenu(open ? null : { id, path: pathname })}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowDown") {
                        e.preventDefault();
                        focusFirst.current = true;
                        if (open) menuRefs.current[id]?.querySelector<HTMLAnchorElement>("a")?.focus();
                        else setMenu({ id, path: pathname });
                      } else if (e.key === "Escape" && open) {
                        setMenu(null);
                      }
                    }}
                  >
                    <span>
                      <Hot text={item.text} />
                    </span>
                    <span aria-hidden="true" className="menubar__caret">
                      ▼
                    </span>
                  </button>
                  <ul
                    id={listId}
                    ref={(el) => {
                      menuRefs.current[id] = el;
                    }}
                    className="menu"
                    hidden={!open}
                    onKeyDown={onMenuKey(id)}
                  >
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          className="menu__link"
                          aria-current={isActive(pathname, c.href) ? "page" : undefined}
                          onClick={() => setMenu(null)}
                        >
                          <span>
                            <Hot text={c.text} />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          className="menubar__crt"
          aria-pressed={crtOn}
          onClick={() => setCrtOn((v) => !v)}
          aria-label={crtOn ? "Disable CRT scanline texture" : "Enable CRT scanline texture"}
        >
          CRT:{crtOn ? "ON" : "OFF"}
        </button>

        <Link
          href={cta.href}
          onClick={onJoin}
          className={cn(buttonClass({ size: "sm" }), "menubar__cta")}
        >
          {cta.text.startsWith("Join ") ? (
            <>
              Join<span className="menubar__cta-long">{cta.text.slice(4)}</span>
            </>
          ) : (
            cta.text
          )}
        </Link>

        <button
          id={`${baseId}-toggle`}
          type="button"
          className={cn(buttonClass({ variant: "secondary", size: "sm" }), "menubar__toggle")}
          aria-expanded={mobileOpen}
          aria-controls={`${baseId}-mobile`}
          onClick={() => setMobile(mobileOpen ? null : pathname)}
        >
          <span aria-hidden="true">{mobileOpen ? "×" : "≡"}</span> Menu
        </button>
      </div>

      <nav
        id={`${baseId}-mobile`}
        aria-label="Primary (mobile)"
        className="container-page mobile-menu"
        hidden={!mobileOpen}
      >
        <ul>
          {items.map((item) => (
            <li key={item.href}>
              {item.children?.length ? (
                <>
                  <span className="menu__link" aria-hidden="true">
                    <Hot text={item.text} />
                  </span>
                  <ul className="mobile-menu__sub" aria-label={item.text}>
                    {item.children.map((c, ci) => (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          className="menu__link"
                          aria-current={isActive(pathname, c.href) ? "page" : undefined}
                        >
                          <span aria-hidden="true" className="mobile-menu__tree">
                            {ci === item.children!.length - 1 ? " └─" : " ├─"}
                          </span>
                          <span>{c.text}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <Link
                  href={item.href}
                  className="menu__link"
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                >
                  <span>
                    <Hot text={item.text} />
                  </span>
                </Link>
              )}
            </li>
          ))}
        </ul>
        <Link
          href={cta.href}
          onClick={(e) => {
            setMobile(null);
            onJoin(e);
          }}
          className={cn(buttonClass({ block: true }), "mobile-menu__cta")}
        >
          {cta.text}
        </Link>
      </nav>

      <HermesMarquee />
    </header>
  );
}
