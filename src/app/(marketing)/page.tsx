import Link from "next/link";
import {
  CTABand,
  FAQ,
  FeatureGrid,
  SectionTitle,
  SiteMain,
  SpotImage,
  StepList,
  Window,
  ButtonLink,
} from "@/components/site";
import { HomeHero } from "@/components/home/HomeHero";
import { LensMirror } from "@/components/home/LensMirror";
import { PartnerPilotDialog } from "@/components/waitlist/PartnerPilotDialog";
import { WaitlistForm } from "@/components/waitlist/WaitlistForm";
import { home, lensOrder, lenses } from "@/content";
import { toMetadata } from "@/lib/page-meta";

export const metadata = toMetadata(home.meta);

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tryoptic.cc";

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Optic",
      url: SITE_URL,
      description:
        "Optic is a private footprint self-audit that shows people what recruiters, investors and visa screeners may conclude from their public online presence.",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Optic",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

const LENS_IMAGE = {
  career: "lens-career",
  founder: "lens-founder",
  visa: "lens-visa",
  privacy: "lens-privacy",
} as const;

export default function HomePage() {
  return (
    <SiteMain>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />

      <HomeHero />

      <LensMirror />

      <Window tone="grey" title={home.lenses.intro.eyebrow} aria-label={home.lenses.intro.title}>
        <SectionTitle title={home.lenses.intro.title} body={home.lenses.intro.body} />
        <FeatureGrid
          columns={4}
          variant="plain"
          items={lensOrder.map((id) => ({
            title: lenses[id].name,
            body: lenses[id].teaser,
            image: LENS_IMAGE[id],
            link: { text: `The ${lenses[id].name} lens`, href: lenses[id].href },
          }))}
        />
      </Window>

      <Window id="how" tone="blue" title={home.howItWorks.intro.eyebrow} aria-label={home.howItWorks.intro.title}>
        <SectionTitle title={home.howItWorks.intro.title} />
        <StepList layout="columns" items={[...home.howItWorks.steps]} />
        <p className="mt-8 text-center">
          <Link href={home.howItWorks.link.href}>
            {home.howItWorks.link.text} <span aria-hidden="true">→</span>
          </Link>
        </p>
      </Window>

      <Window id="hermes" tone="black" title={home.hermes.intro.eyebrow} aria-label={home.hermes.intro.title}>
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="stack-4">
            <SectionTitle align="left" flourish={false} title={home.hermes.intro.title} body={home.hermes.intro.body} />
            <div className="btn-row">
              <ButtonLink href={home.hermes.link.href} variant="secondary">
                {home.hermes.link.text}
              </ButtonLink>
            </div>
          </div>
          <SpotImage name="company-lens" tone="black" size={192} decorative className="mx-auto" />
        </div>
      </Window>

      <Window id="examples" tone="grey" title={home.samples.intro.eyebrow} aria-label={home.samples.intro.title}>
        <SectionTitle title={home.samples.intro.title} body={home.samples.intro.body} />
        <FeatureGrid
          columns={3}
          variant="cards"
          cardTone="blue"
          items={home.samples.cards.map((c) => ({
            eyebrow: c.lensLabel,
            badge: c.verdictLabel,
            title: c.title,
            body: c.body,
            meta: c.source,
          }))}
        />
      </Window>

      <Window id="privacy" tone="blue" title={home.privacy.intro.eyebrow} aria-label={home.privacy.intro.title}>
        <div className="grid items-center gap-8 md:grid-cols-[auto_minmax(0,1fr)]">
          <SpotImage name="trust-lock" tone="blue" size={192} decorative className="mx-auto" />
          <div className="stack-4">
            <SectionTitle align="left" flourish={false} title={home.privacy.intro.title} body={home.privacy.intro.body} />
            <p>
              <Link href={home.privacy.link.href}>
                {home.privacy.link.text} <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </div>
      </Window>


      <Window tone="grey" title={home.boundaries.intro.eyebrow} aria-label={home.boundaries.intro.title}>
        <SectionTitle title={home.boundaries.intro.title} />
        <FeatureGrid columns={2} variant="rules" items={[...home.boundaries.items]} />
      </Window>

      <Window id="faq" tone="grey" title={home.faq.intro.eyebrow} aria-label={home.faq.intro.title}>
        <SectionTitle title={home.faq.intro.title} />
        <FAQ items={[...home.faq.items]} />
      </Window>

      <CTABand
        id="join"
        windowTitle="Early access"
        title={home.join.title}
        body={home.join.body}
        note={home.join.note}
        footer={
          <p className="text-[14px]">
            {home.join.partner.text} <PartnerPilotDialog />
          </p>
        }
      >
        <WaitlistForm
          id="waitlist-form-secondary"
          inputId="waitlist-email-secondary"
          location="bottom"
          buttonVariant="primary"
          submitLabel="Join the waitlist"
        />
      </CTABand>
    </SiteMain>
  );
}
