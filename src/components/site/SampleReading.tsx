import { Window } from "./Window";
import { FindingList } from "./Data";
import type { FindingItem, WindowTone } from "./types";

export interface SampleReadingProps {
  /** Legend, e.g. "Career lens · Sample reading". */
  title: string;
  /** Evidence sources shown top-right, e.g. "Resume · LinkedIn". */
  sources?: string;
  intentLabel?: string;
  intent: string;
  findingsLabel?: string;
  findings: FindingItem[];
  focusLabel?: string;
  focus: string;
  note?: string;
  tone?: WindowTone;
  id?: string;
}

/**
 * Two-column "what you mean vs. what they notice" reading. Maps 1:1 onto a
 * lens page's `sample` content and the home lens tabs.
 */
export function SampleReading({
  title,
  sources,
  intentLabel = "What you intend to signal",
  intent,
  findingsLabel = "What a reviewer may notice",
  findings,
  focusLabel = "Recommended focus",
  focus,
  note,
  tone = "blue",
  id,
}: SampleReadingProps) {
  return (
    <Window as="div" id={id} nested tone={tone} title={title} titleAlign="left">
      {sources ? <p className="meta mb-6">Reading: {sources}</p> : null}
      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:gap-x-10">
        <div className="stack-2 md:col-start-1 md:row-start-1">
          <p className="eyebrow">{intentLabel}</p>
          <p className="text-[20px] leading-[1.45]">{intent}</p>
        </div>
        <div className="stack-2 md:col-start-2 md:row-span-2 md:row-start-1">
          <p className="eyebrow">{findingsLabel}</p>
          <FindingList items={findings} />
          {note ? <p className="meta pt-2">{note}</p> : null}
        </div>
        <div className="stack-1 self-end border-t border-dashed border-rule pt-4 md:col-start-1 md:row-start-2">
          <p className="eyebrow">{focusLabel}</p>
          <p>{focus}</p>
        </div>
      </div>
    </Window>
  );
}
