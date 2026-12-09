import { notFound } from "next/navigation";
import Link from "next/link";
import {
  FeatureGrid,
  PageHero,
  Panel,
  SampleReading,
  SectionTitle,
  SiteMain,
  SpotImage,
  Window,
} from "@/components/site";
import { JoinBand } from "@/components/home/JoinBand";
import { lensLabels, lensOrder, lenses, type LensId } from "@/content";
import { toMetadata } from "@/lib/page-meta";

const IMAGE = {
  career: "lens-career",
  founder: "lens-founder",
  visa: "lens-visa",
  privacy: "lens-privacy",
} as const;

function getLens(id: string) {
  return (lensOrder as string[]).includes(id) ? lenses[id as LensId] : null;
}

export function generateStaticParams() {
  return lensOrder.map((lens) => ({ lens }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ lens: string }> }) {
  const lens = getLens((await params).lens);
  return lens ? toMetadata(lens.meta) : {};
}

export default async function LensPage({ params }: { params: Promise<{ lens: string }> }) {
  const lens = getLens((await params).lens);
  if (!lens) notFound();
  const others = lensOrder.filter((id) => id !== lens.id).map((id) => lenses[id]);

  return (
    <SiteMain>
      <PageHero
        breadcrumb={[{ label: "Optic", href: "/" }, { label: "Lenses" }, { label: lens.name }]}
        eyebrow={lens.hero.eyebrow}
        title={lens.hero.title}
        body={lens.hero.body}
        primary={lens.cta.primary}
        visual={<SpotImage name={IMAGE[lens.id]} tone="blue" size={256} decorative priority />}
      />

      <Window tone="grey" title="At a glance" aria-label="At a glance">
        <div className="grid gap-8 md:grid-cols-2">
          <Panel tone="white" label={lensLabels.audience}>
            <ul className="stack-2">
              {lens.audience.map((a) => (
                <li key={a}>
                  <span aria-hidden="true">» </span>
                  {a}
                </li>
              ))}
            </ul>
          </Panel>
          <Panel tone="white" label={lensLabels.moment}>
            <p>{lens.moment}</p>
          </Panel>
        </div>
        <Panel flat className="mt-8" label={lens.boundary.title}>
          <p>{lens.boundary.body}</p>
        </Panel>
      </Window>

      <Window tone="grey" title="Through their eyes" aria-label={lens.notices.title}>
        <SectionTitle title={lens.notices.title} />
        <FeatureGrid columns={2} variant="rules" items={[...lens.notices.items]} />
      </Window>

      <SampleReading
        id="sample"
        title={`${lens.name} lens · ${lensLabels.sample}`}
        sources={lens.sample.sources}
        intentLabel={lensLabels.intent}
        intent={lens.sample.intent}
        findingsLabel={lens.sample.findingsLabel}
        findings={lens.sample.findings}
        focusLabel={lensLabels.focus}
        focus={lens.sample.focus}
        note={lensLabels.sampleNote}
      />

      <Window tone="grey" title="Sources" aria-label={lensLabels.sources}>
        <SectionTitle title={lensLabels.sources} body={lens.sources.body} />
        <FeatureGrid
          columns={lens.sources.items.length === 3 ? 3 : 4}
          variant="plain"
          items={lens.sources.items.map((s) => ({ title: s.name, body: s.detail }))}
        />
      </Window>

      <JoinBand
        title={lens.cta.title}
        footer={
          <p className="text-[14px]">
            Other lenses:{" "}
            {others.map((o, i) => (
              <span key={o.id}>
                {i > 0 ? " · " : null}
                <Link href={o.href}>{o.name}</Link>
              </span>
            ))}
          </p>
        }
      />
    </SiteMain>
  );
}
