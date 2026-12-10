import { FeatureGrid, PageHero, SectionTitle, SiteMain, SpotImage, StepList, Window } from "@/components/site";
import { AsciiLens } from "@/components/fx";
import { JoinBand } from "@/components/home/JoinBand";
import { hermes } from "@/content";
import { toMetadata } from "@/lib/page-meta";

export const metadata = toMetadata(hermes.meta);

export default function HermesPage() {
  const { hero, what, install, who, join, independence } = hermes;
  return (
    <SiteMain>
      <PageHero
        tone="black"
        breadcrumb={[{ label: "Optic", href: "/" }, { label: "Hermes" }]}
        eyebrow={hero.eyebrow}
        title={hero.title}
        titleFont="serif"
        body={hero.body}
        primary={hero.primary}
        secondary={hero.secondary}
        crt
        visual={<AsciiLens className="w-full max-w-[360px]" color="#55ffff" opacity={0.85} />}
      />

      <Window tone="grey" title={what.intro.eyebrow} aria-label={what.intro.title}>
        <SectionTitle title={what.intro.title} />
        <FeatureGrid columns={3} variant="rules" items={[...what.items]} />
      </Window>

      <Window tone="blue" title={install.intro.eyebrow} aria-label={install.intro.title}>
        <SectionTitle title={install.intro.title} />
        <StepList items={[...install.steps]} />
      </Window>

      <Window tone="grey" title={who.intro.eyebrow} aria-label={who.intro.title}>
        <div className="grid items-center gap-8 md:grid-cols-[auto_minmax(0,1fr)]">
          <SpotImage name="empty-state" tone="grey" size={192} decorative className="mx-auto" />
          <SectionTitle align="left" flourish={false} title={who.intro.title} body={who.intro.body} />
        </div>
      </Window>

      <JoinBand
        title={join.title}
        body={join.body}
        utmCampaign="hermes-plugin"
        footer={<p className="meta">{independence}</p>}
      />
    </SiteMain>
  );
}
