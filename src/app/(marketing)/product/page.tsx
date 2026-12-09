import {
  FeatureGrid,
  KeyValue,
  PageHero,
  Panel,
  SectionTitle,
  SiteMain,
  SpotImage,
  Window,
} from "@/components/site";
import { JoinBand } from "@/components/home/JoinBand";
import { product } from "@/content";
import { toMetadata } from "@/lib/page-meta";

export const metadata = toMetadata(product.meta);

export default function ProductPage() {
  const { hero, setup, stages, report, doesNot, cta } = product;
  return (
    <SiteMain>
      <PageHero
        breadcrumb={[{ label: "Optic", href: "/" }, { label: "How it works" }]}
        title={hero.title}
        body={hero.body}
        primary={cta.primary}
        visual={<SpotImage name="product-archive" tone="blue" size={256} decorative priority />}
      />

      <Window tone="grey" title={setup.eyebrow} aria-label={setup.title}>
        <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <SectionTitle align="left" flourish={false} title={setup.title} body={setup.body} />
          <Panel tone="white" label="You write">
            <p className="text-[18px]">{setup.example}</p>
          </Panel>
        </div>
      </Window>

      {stages.map((s, i) => (
        <Window
          key={s.id}
          id={s.id}
          tone={i % 2 === 0 ? "blue" : "grey"}
          title={`${s.index} · ${s.eyebrow}`}
          titleAlign="left"
          aria-label={s.title}
        >
          <SectionTitle align="left" flourish={false} title={s.title} body={s.body} />
          <p className="meta mt-2">[{s.meta}]</p>
          <ul className="mt-4 stack-2">
            {s.details.map((d) => (
              <li key={d}>
                <span aria-hidden="true">» </span>
                {d}
              </li>
            ))}
          </ul>
        </Window>
      ))}

      <Window id="report" tone="grey" title={report.intro.eyebrow} aria-label={report.intro.title}>
        <SectionTitle title={report.intro.title} />
        <FeatureGrid columns={2} variant="rules" items={[...report.parts]} />
        <Panel tone="white" label={report.verdicts.title} className="mt-10">
          <p className="mb-4">{report.verdicts.body}</p>
          <KeyValue items={report.verdicts.items.map((v) => ({ label: v.label, value: v.body }))} />
        </Panel>
      </Window>

      <Window tone="blue" title={doesNot.intro.eyebrow} aria-label={doesNot.intro.title}>
        <SectionTitle title={doesNot.intro.title} />
        <FeatureGrid columns={2} variant="rules" items={[...doesNot.items]} />
      </Window>

      <JoinBand title={cta.title} />
    </SiteMain>
  );
}
