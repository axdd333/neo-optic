import { CTABand, FeatureGrid, PageHero, Panel, SectionTitle, SiteMain, StepList, Window, buttonClass } from "@/components/site";
import { VantaField } from "@/components/fx";
import { PartnerPilotDialog } from "@/components/waitlist/PartnerPilotDialog";
import { partners } from "@/content";
import { toMetadata } from "@/lib/page-meta";

export const metadata = toMetadata(partners.meta);

export default function PartnersPage() {
  const { hero, segments, fit, pilot, terms, cta } = partners;
  return (
    <SiteMain>
      <PageHero
        breadcrumb={[{ label: "Optic", href: "/" }, { label: "Partners" }]}
        eyebrow={hero.eyebrow}
        title={hero.title}
        body={hero.body}
        background={<VantaField effect="net" />}
      >
        <PartnerPilotDialog
          trigger={
            <button type="button" className={buttonClass()}>
              {hero.primary.text} <span aria-hidden="true">→</span>
            </button>
          }
        />
      </PageHero>

      <Window tone="grey" title={segments.intro.eyebrow} aria-label={segments.intro.title}>
        <SectionTitle title={segments.intro.title} />
        <FeatureGrid columns={2} variant="rules" items={[...segments.items]} />
      </Window>

      <Window tone="blue" title={fit.intro.eyebrow} aria-label={fit.intro.title}>
        <SectionTitle title={fit.intro.title} body={fit.intro.body} />
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <Panel label={terms.get.title}>
            <ul className="stack-2">
              {terms.get.items.map((i) => (
                <li key={i}>
                  <span aria-hidden="true">[x] </span>
                  {i}
                </li>
              ))}
            </ul>
          </Panel>
          <Panel label={terms.dontGet.title}>
            <ul className="stack-2">
              {terms.dontGet.items.map((i) => (
                <li key={i}>
                  <span aria-hidden="true">[ ] </span>
                  {i}
                </li>
              ))}
            </ul>
            <p className="meta mt-4">{terms.dontGet.note}</p>
          </Panel>
        </div>
      </Window>

      <Window tone="grey" title={pilot.intro.eyebrow} aria-label={pilot.intro.title}>
        <SectionTitle title={pilot.intro.title} />
        <StepList items={[...pilot.steps]} />
      </Window>

      <CTABand
        id={partners.formAnchor}
        windowTitle="Get in touch"
        title={cta.title}
        body={cta.body}
      >
        <PartnerPilotDialog
          trigger={
            <button type="button" className={buttonClass()}>
              {cta.primary.text} <span aria-hidden="true">→</span>
            </button>
          }
        />
      </CTABand>
    </SiteMain>
  );
}
