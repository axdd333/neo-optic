import { FeatureGrid, KeyValue, PageHero, Prose, SectionTitle, SiteMain, SpotImage, Window } from "@/components/site";
import { JoinBand } from "@/components/home/JoinBand";
import { company } from "@/content";
import { toMetadata } from "@/lib/page-meta";

export const metadata = toMetadata(company.meta);

export default function CompanyPage() {
  const { hero, why, principles, contact, cta } = company;
  return (
    <SiteMain>
      <PageHero
        breadcrumb={[{ label: "Optic", href: "/" }, { label: "Company" }]}
        eyebrow={hero.eyebrow}
        title={hero.title}
        titleFont="serif"
        body={hero.body}
        primary={cta.primary}
        visual={<SpotImage name="company-lens" tone="blue" size={256} decorative priority />}
      />

      <Window tone="grey" title={why.eyebrow} aria-label={why.title}>
        <SectionTitle title={why.title} />
        <Prose className="mx-auto">
          {why.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Prose>
      </Window>

      <Window tone="blue" title={principles.intro.eyebrow} aria-label={principles.intro.title}>
        <SectionTitle title={principles.intro.title} />
        <FeatureGrid columns={2} variant="rules" items={[...principles.items]} />
      </Window>

      <Window tone="grey" title={contact.intro.eyebrow} aria-label={contact.intro.title}>
        <SectionTitle title={contact.intro.title} />
        <KeyValue
          className="mx-auto max-w-[560px]"
          items={contact.channels.map((c) => ({ label: c.label, value: <a href={c.link.href}>{c.link.text}</a> }))}
        />
      </Window>

      <JoinBand title={cta.title} />
    </SiteMain>
  );
}
