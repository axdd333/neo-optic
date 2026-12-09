import Link from "next/link";
import { FeatureGrid, KeyValue, PageHero, Panel, SectionTitle, SiteMain, SpotImage, Window } from "@/components/site";
import { DataFlowDiagram } from "@/components/fx";
import { JoinBand } from "@/components/home/JoinBand";
import { trust } from "@/content";
import { toMetadata } from "@/lib/page-meta";

export const metadata = toMetadata(trust.meta);

export default function TrustPage() {
  const { hero, flow, promises, keep, contact, cta } = trust;
  return (
    <SiteMain>
      <PageHero
        breadcrumb={[{ label: "Optic", href: "/" }, { label: "Trust" }]}
        title={hero.title}
        body={hero.body}
        primary={cta.primary}
        visual={<SpotImage name="trust-lock" tone="blue" size={256} decorative priority />}
      />

      <Window tone="grey" title={flow.intro.eyebrow} aria-label={flow.intro.title}>
        <SectionTitle title={flow.intro.title} />
        <DataFlowDiagram
          description="Your archive is read on your device. Private messages stay behind and names are hidden. Only a short excerpt you approve is shared for review, and nothing is kept."
        />
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <Panel tone="white" label={flow.staysWithYou.title}>
            <ul className="stack-2">
              {flow.staysWithYou.items.map((i) => (
                <li key={i}>
                  <span aria-hidden="true">[x] </span>
                  {i}
                </li>
              ))}
            </ul>
          </Panel>
          <Panel tone="white" label={flow.shared.title}>
            <ul className="stack-2">
              {flow.shared.items.map((i) => (
                <li key={i}>
                  <span aria-hidden="true">» </span>
                  {i}
                </li>
              ))}
            </ul>
            <p className="meta mt-4">{flow.shared.note}</p>
          </Panel>
        </div>
      </Window>

      <Window tone="blue" title={promises.intro.eyebrow} aria-label={promises.intro.title}>
        <SectionTitle title={promises.intro.title} />
        <FeatureGrid columns={3} variant="rules" items={[...promises.items]} />
      </Window>

      <Window tone="grey" title={keep.intro.eyebrow} aria-label={keep.intro.title}>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="stack-4">
            <SectionTitle align="left" flourish={false} title={keep.intro.title} body={keep.intro.body} />
            <p>
              <Link href={keep.link.href}>
                {keep.link.text} <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
          <Panel tone="white" label={contact.title}>
            <p className="mb-4">{contact.body}</p>
            <KeyValue
              items={contact.channels.map((c) => ({
                label: c.label,
                value: <a href={c.link.href}>{c.link.text}</a>,
              }))}
            />
          </Panel>
        </div>
      </Window>

      <JoinBand title={cta.title} />
    </SiteMain>
  );
}
