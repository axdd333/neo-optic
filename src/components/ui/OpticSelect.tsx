"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export interface OpticSelectOption<T extends string> {
  id: T;
  label: string;
}

interface OpticSelectProps<T extends string> {
  id: string;
  value: T | undefined;
  onChange: (value: T | undefined) => void;
  options: Array<OpticSelectOption<T>>;
  placeholder?: string;
  className?: string;
}

export function OpticSelect<T extends string>({
  id,
  value,
  onChange,
  options,
  placeholder = "Select option",
  className,
}: OpticSelectProps<T>) {
  const [open, setOpen] = React.useState(false);
  const [focusedIndex, setFocusedIndex] = React.useState(0);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const optionRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const selected = options.find((o) => o.id === value);

  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setFocusedIndex((prev) => {
          const next = (prev + 1) % options.length;
          optionRefs.current[next]?.focus();
          return next;
        });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setFocusedIndex((prev) => {
          const next = (prev - 1 + options.length) % options.length;
          optionRefs.current[next]?.focus();
          return next;
        });
      } else if (e.key === "Home") {
        e.preventDefault();
        setFocusedIndex(0);
        optionRefs.current[0]?.focus();
      } else if (e.key === "End") {
        e.preventDefault();
        const last = options.length - 1;
        setFocusedIndex(last);
        optionRefs.current[last]?.focus();
      }
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, options.length]);

  return (
    <div ref={rootRef} className={cn("relative w-full", className)}>
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => {
          const nextOpen = !open;
          setOpen(nextOpen);
          if (nextOpen) {
            const idx = Math.max(
              0,
              options.findIndex((o) => o.id === value)
            );
            setFocusedIndex(idx);
          }
        }}
        className="field-input flex cursor-pointer items-center justify-between gap-2 text-left"
      >
        <span>{selected ? selected.label : placeholder}</span>
        <span aria-hidden="true" className="text-[12px]">
          {open ? "▲" : "▼"}
        </span>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-labelledby={id}
          className="menu right-0 max-h-56 overflow-y-auto"
        >
          {options.map((opt, idx) => {
            const isSelected = opt.id === value;
            return (
              <li key={opt.id} role="option" aria-selected={isSelected}>
                <button
                  ref={(el) => {
                    optionRefs.current[idx] = el;
                  }}
                  type="button"
                  tabIndex={idx === focusedIndex ? 0 : -1}
                  onClick={() => {
                    onChange(isSelected ? undefined : opt.id);
                    setOpen(false);
                  }}
                  data-selected={isSelected || undefined}
                  className="menu__link w-full cursor-pointer border-0 bg-transparent text-left"
                >
                  <span>{opt.label}</span>
                  {isSelected ? <span aria-hidden="true">[x]</span> : null}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
