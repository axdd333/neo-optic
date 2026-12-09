import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import type { FindingItem, FindingTone, LinkItem } from "./types";

/* ── KeyValue: Label ........ value ─────────────────────────────────────── */
export interface KeyValueProps {
  items: Array<{ label: string; value: React.ReactNode }>;
  className?: string;
}

/** DOS-style dotted-leader list (a <dl>). */
export function KeyValue({ items, className }: KeyValueProps) {
  return (
    <dl className={cn("kv", className)}>
      {items.map((it) => (
        <div key={it.label} className="kv__row">
          <dt className="kv__label">{it.label}</dt>
          <span aria-hidden="true" className="kv__lead" />
          <dd className="kv__value">{it.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ── StatRow ────────────────────────────────────────────────────────────── */
export interface StatRowProps {
  items: Array<{ value: string; label: string }>;
  className?: string;
}

/** Row of big figures separated by dashed rules. */
export function StatRow({ items, className }: StatRowProps) {
  return (
    <dl className={cn("stats", className)}>
      {items.map((it) => (
        <div key={it.label} className="stats__item">
          <dt className="stats__label">{it.label}</dt>
          <dd className="stats__value">{it.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ── StepList ───────────────────────────────────────────────────────────── */
export interface StepItem {
  index?: string;
  title: string;
  body: string;
  meta?: string;
}

export interface StepListProps {
  items: StepItem[];
  /** rows (default) or side-by-side columns from 768px. */
  layout?: "rows" | "columns";
  headingAs?: "h3" | "h4";
  className?: string;
}

/** Numbered steps. `index` defaults to 01, 02 … */
export function StepList({ items, layout = "rows", headingAs = "h3", className }: StepListProps) {
  const H = headingAs;
  return (
    <ol
      className={cn("steps", layout === "columns" && "steps--columns", className)}
      style={layout === "columns" ? ({ "--steps-cols": items.length } as React.CSSProperties) : undefined}
    >
      {items.map((s, i) => (
        <li key={s.title} className="steps__item">
          <span className="steps__index" aria-hidden="true">
            [{s.index ?? String(i + 1).padStart(2, "0")}]
          </span>
          <div>
            <H className="steps__title">{s.title}</H>
            <p className="steps__body">{s.body}</p>
            {s.meta ? <span className="steps__meta">{s.meta}</span> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ── FindingList ────────────────────────────────────────────────────────── */
const MARK: Record<FindingTone, { glyph: string; sr: string }> = {
  amber: { glyph: "[!]", sr: "Worth reviewing:" },
  neutral: { glyph: "[~]", sr: "Note:" },
  sage: { glyph: "[+]", sr: "Looks good:" },
};

export function FindingList({ items, className }: { items: FindingItem[]; className?: string }) {
  return (
    <ul className={cn("findings", className)}>
      {items.map((f) => (
        <li key={f.label} className="findings__item">
          <span aria-hidden="true" className={cn("findings__mark", `findings__mark--${f.tone}`)}>
            {MARK[f.tone].glyph}
          </span>
          <div>
            <p className="findings__label">
              <span className="sr-only">{MARK[f.tone].sr} </span>
              {f.label}
            </p>
            <p className="findings__detail">{f.detail}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/* ── FAQ ────────────────────────────────────────────────────────────────── */
export interface FAQItem {
  question: string;
  answer: string;
  link?: LinkItem;
}

export interface FAQProps {
  items: FAQItem[];
  /** Index of an item to render open. */
  defaultOpen?: number;
  className?: string;
}

/** Native <details>/<summary> disclosure styled as [+] / [-]. */
export function FAQ({ items, defaultOpen, className }: FAQProps) {
  return (
    <ul className={cn("faq", className)}>
      {items.map((q, i) => (
        <li key={q.question}>
          <details className="faq__item" open={i === defaultOpen || undefined}>
            <summary className="faq__q">
              <span aria-hidden="true" className="faq__icon" />
              <span className="faq__q-text">{q.question}</span>
            </summary>
            <div className="faq__a prose">
              <p>{q.answer}</p>
              {q.link ? (
                <p>
                  <Link href={q.link.href}>{q.link.text}</Link>
                </p>
              ) : null}
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}

/* ── ComparisonTable ────────────────────────────────────────────────────── */
export type ComparisonCell = string | boolean | string[];

export interface ComparisonTableProps {
  /** Column headers; the first is the row-label header. */
  columns: string[];
  rows: Array<{ label: string; values: ComparisonCell[] }>;
  /** Index into `values` of the column to highlight (e.g. Optic). */
  highlight?: number;
  caption?: string;
  className?: string;
}

function Cell({ value }: { value: ComparisonCell }) {
  if (value === true)
    return (
      <span className="cmp__yes">
        <span aria-hidden="true">[x]</span>
        <span className="sr-only">Yes</span>
      </span>
    );
  if (value === false)
    return (
      <span className="cmp__no">
        <span aria-hidden="true">[ ]</span>
        <span className="sr-only">No</span>
      </span>
    );
  if (Array.isArray(value))
    return (
      <ul className="cmp__list">
        {value.map((v) => (
          <li key={v}>{v}</li>
        ))}
      </ul>
    );
  return <>{value}</>;
}

/** Bordered table; scrolls horizontally on small screens (focusable region). */
export function ComparisonTable({ columns, rows, highlight, caption, className }: ComparisonTableProps) {
  const id = React.useId();
  return (
    <div
      className={cn("cmp", className)}
      role="region"
      aria-labelledby={caption ? `${id}-cap` : undefined}
      aria-label={caption ? undefined : "Comparison table"}
      tabIndex={0}
    >
      <table>
        {caption ? <caption id={`${id}-cap`}>{caption}</caption> : null}
        <thead>
          <tr>
            {columns.map((c, i) => (
              <th key={c} scope="col" className={i - 1 === highlight ? "cmp__hl" : undefined}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              {r.values.map((v, i) => (
                <td key={i} className={i === highlight ? "cmp__hl" : undefined}>
                  <Cell value={v} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
