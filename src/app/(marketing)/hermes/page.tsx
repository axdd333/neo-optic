import {
  CopyCommand,
  FeatureGrid,
  PageHero,
  SectionTitle,
  SiteMain,
  SpotImage,
  Window,
} from "@/components/site";
import { AsciiLens, CRTGlow } from "@/components/fx";
import { JoinBand } from "@/components/home/JoinBand";
import { hermes } from "@/content";
import { toMetadata } from "@/lib/page-meta";

export const metadata = toMetadata(hermes.meta);

const INSTALL_CMD =
  "hermes plugins install https://github.com/axdd333/optic-hermes && hermes plugins enable optic";

export default function HermesPage() {
  const { hero, what, install, who, join, independence } = hermes;
  return (
    <SiteMain>
      <PageHero
        tone="black"
        windowTitle="★ OPTIC FOR HERMES · v0.5.1 ★"
        breadcrumb={[{ label: "Optic", href: "/" }, { label: "Hermes" }]}
        eyebrow={hero.eyebrow}
        title={hero.title}
        titleFont="serif"
        body={hero.body}
        primary={hero.primary}
        secondary={hero.secondary}
        crt
        className="hermes-extreme"
        visual={
          <div className="lens-rig w-full max-w-[300px]">
            <div className="lens-rig__hud lens-rig__hud--top" aria-hidden="true">
              <span>┌ HERMES.PLG</span>
              <span>v0.5.1 ┐</span>
            </div>
            <AsciiLens className="w-full" cols={52} color="#55ff77" opacity={0.95} />
            <div className="lens-rig__hud lens-rig__hud--bot" aria-hidden="true">
              <span>└ LOCAL-FIRST</span>
              <span>OPEN SOURCE ┘</span>
            </div>
          </div>
        }
      >
        <div className="w-full max-w-[560px] pt-1">
          <CopyCommand command={INSTALL_CMD} label="Copy Hermes install command" />
        </div>
      </PageHero>

      <Window
        tone="black"
        title={install.intro.eyebrow}
        titleRight="3 COMMANDS"
        backdrop={<CRTGlow />}
        className="hermes-extreme"
        aria-label={install.intro.title}
      >
        <div className="hermes-hazard mb-4" aria-hidden="true" />
        <SectionTitle title={install.intro.title} />
        <ol className="m-0 list-none space-y-3 p-0">
          <li className="border-2 border-solid border-[#808080] bg-[#0c0c0c] p-3">
            <p className="m-0 mb-2 font-mono text-[12.5px] font-bold text-[#ffff55]">
              [01] {install.steps[0].title}
            </p>
            <CopyCommand command={INSTALL_CMD} label="Copy install and enable command" />
          </li>
          <li className="border-2 border-solid border-[#808080] bg-[#0c0c0c] p-3">
            <p className="m-0 mb-1.5 font-mono text-[12.5px] font-bold text-[#ffff55]">
              [02] {install.steps[1].title}
            </p>
            <p className="m-0 mb-2 text-[12.5px] text-[#c0c0c0]">{install.steps[1].body}</p>
            <CopyCommand command="hermes optic run" label="Copy hermes optic run command" />
          </li>
          <li className="border-2 border-solid border-[#808080] bg-[#0c0c0c] p-3">
            <p className="m-0 mb-1.5 font-mono text-[12.5px] font-bold text-[#ffff55]">
              [03] {install.steps[2].title}
            </p>
            <p className="m-0 mb-2 text-[12.5px] text-[#c0c0c0]">{install.steps[2].body}</p>
            <div className="grid gap-2 sm:grid-cols-2">
              <CopyCommand command="hermes optic setup" label="Copy hermes optic setup command" />
              <CopyCommand command="hermes optic forget" label="Copy hermes optic forget command" />
            </div>
          </li>
        </ol>
      </Window>

      <Window tone="grey" title={what.intro.eyebrow} aria-label={what.intro.title}>
        <SectionTitle title={what.intro.title} />
        <FeatureGrid columns={3} variant="rules" items={[...what.items]} />
      </Window>

      <Window tone="grey" title={who.intro.eyebrow} aria-label={who.intro.title}>
        <div className="grid items-center gap-6 md:grid-cols-[auto_minmax(0,1fr)]">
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
