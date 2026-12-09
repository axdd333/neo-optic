import type { ReactNode } from "react";
import { Breadcrumb, Eyebrow, Prose, SiteMain, Window } from "@/components/site";

interface LegalPageShellProps {
  kicker: string;
  title: string;
  updated: string;
  children: ReactNode;
}

/** Legal documents: one grey window, DOS breadcrumb, 68ch prose. */
export function LegalPageShell({ kicker, title, updated, children }: LegalPageShellProps) {
  return (
    <SiteMain>
      <Window tone="grey" as="article" title="Legal" aria-labelledby="legal-title">
        <div className="mx-auto max-w-[72ch] stack-3">
          <Breadcrumb
            items={[
              { label: "Optic", href: "/" },
              { label: "Legal" },
              { label: kicker },
            ]}
          />
          <header className="stack-2 border-b border-dashed border-rule pb-6">
            <Eyebrow>{kicker}</Eyebrow>
            <h1 id="legal-title" className="heading-mono">
              {title}
            </h1>
            <p className="meta">Last updated: {updated}</p>
          </header>
          <Prose as="div" className="prose--legacy">
            {children}
          </Prose>
        </div>
      </Window>
    </SiteMain>
  );
}
