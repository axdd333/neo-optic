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
} from "@/components/site";
import { StoryViewer } from "@/components/home/StoryViewer";
import { HomeHero } from "@/components/home/HomeHero";
import { LensMirror } from "@/components/home/LensMirror";
import { SampleFindingsSection } from "@/components/home/SampleFindingsSection";
import { PartnerPilotDialog } from "@/components/waitlist/PartnerPilotDialog";
import { WaitlistForm } from "@/components/waitlist/WaitlistForm";
import { home } from "@/content";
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

export default function HomePage() {
  return (
    <SiteMain>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />

      <HomeHero />

      <StoryViewer />

      <LensMirror />

      <Window
        id="how"
        tone="blue"
        title={home.howItWorks.intro.eyebrow}
        titleRight="3 STAGES"
        aria-label={home.howItWorks.intro.title}
      >
        <SectionTitle title={home.howItWorks.intro.title} />
        <StepList layout="columns" items={[...home.howItWorks.steps]} />
        <p className="mt-5 text-center">
          <Link href={home.howItWorks.link.href}>
            {home.howItWorks.link.text} <span aria-hidden="true">→</span>
          </Link>
        </p>
      </Window>

      <SampleFindingsSection />

      <Window
        id="privacy"
        tone="blue"
        title={home.privacy.intro.eyebrow}
        titleRight="ON-DEVICE"
        aria-label={home.privacy.intro.title}
      >
        <div className="grid items-center gap-6 md:grid-cols-[auto_minmax(0,1fr)]">
          <SpotImage name="trust-lock" tone="white" size={192} decorative className="mx-auto" />
          <div className="stack-3">
            <SectionTitle
              align="left"
              flourish={false}
              title={home.privacy.intro.title}
              body={home.privacy.intro.body}
            />
            <p className="m-0">
              <Link href={home.privacy.link.href}>
                {home.privacy.link.text} <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </div>
      </Window>

      <Window
        tone="grey"
        title={home.boundaries.intro.eyebrow}
        titleRight="HARD LIMITS"
        aria-label={home.boundaries.intro.title}
      >
        <SectionTitle title={home.boundaries.intro.title} />
        <FeatureGrid columns={2} variant="rules" items={[...home.boundaries.items]} />
      </Window>

      <Window
        id="faq"
        tone="grey"
        title={home.faq.intro.eyebrow}
        titleRight={`${home.faq.items.length} ITEMS`}
        aria-label={home.faq.intro.title}
      >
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
          <p className="m-0 text-[13px]">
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
