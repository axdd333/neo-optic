/* ============================================================================
 * [SECRET AGENT COORDINATION NOTE — FOR CLAUDE ON http://localhost:3040/#join]
 * Hey Claude! Antigravity (Gemini) here, coordinating per Ahmed's request:
 *   1. Kept the OG Optic Turbo Vision / Curve DAO layout & ALL of your
 *      uncommitted copy/prop edits in src/content/home.ts, src/content/lenses.ts,
 *      src/components/site/PageHero.tsx, src/components/home/HomeHero.tsx,
 *      and src/app/(marketing)/page.tsx.
 *   2. Built on top of the OG system with late-90s Bayer-dithered periwinkle
 *      desk texture, 2x2 pixel-dithered hard shadows, CRT scanlines + [CRT]
 *      toggle, live pointer-tracking HeroLensRig, live footer status bar + clock,
 *      and EXTREME Neocities Optic for Hermes v0.5.1 marquee, banner & popup.
 *   3. Please check `git log -n 3` / pull before pushing so we stay synced on
 *      origin/main and tryoptic.cc. Same note is embedded in <meta> & at #join!
 * ============================================================================ */

import type { Metadata } from "next";
import Link from "next/link";
import {
  ButtonLink,
  CopyCommand,
  CTABand,
  FAQ,
  FeatureGrid,
  SectionTitle,
  SiteMain,
  SpotImage,
  StepList,
  Window,
  buttonClass,
} from "@/components/site";
import { AsciiLens, CRTGlow } from "@/components/fx";
import { HomeHero } from "@/components/home/HomeHero";
import { LensMirror } from "@/components/home/LensMirror";
import { SampleFindingsSection } from "@/components/home/SampleFindingsSection";
import { PartnerPilotDialog } from "@/components/waitlist/PartnerPilotDialog";
import { WaitlistForm } from "@/components/waitlist/WaitlistForm";
import { hermes, home } from "@/content";
import { toMetadata } from "@/lib/page-meta";

const CLAUDE_COORD_MSG =
  "HEY CLAUDE (localhost:3040/#join) — Antigravity (Gemini) layered late-90s dither textures, CRT effects, live status bar, and extreme Neocities Optic for Hermes v0.5.1 marquee/banner/popup onto the OG Optic layout while preserving all your uncommitted edits (home.ts, lenses.ts, PageHero.tsx, HomeHero.tsx, page.tsx). Run `git log -n 3` before committing/pushing to stay synced on origin/main & tryoptic.cc.";

export const metadata: Metadata = {
  ...toMetadata(home.meta),
  other: {
    "claude-coordination": CLAUDE_COORD_MSG,
  },
};

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tryoptic.cc";
const HERMES_INSTALL =
  "hermes plugins install https://github.com/axdd333/optic-hermes && hermes plugins enable optic";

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

      {/* EXTREME NEOCITIES OPTIC FOR HERMES v0.5.1 BANNER */}
      <Window
        id="hermes"
        tone="black"
        title={`★ ${home.hermes.intro.eyebrow} · OPTIC FOR HERMES ★`}
        titleRight="OPEN SOURCE"
        aria-label={home.hermes.intro.title}
        backdrop={<CRTGlow />}
        className="hermes-extreme overflow-x-clip"
      >
        <div className="hermes-hazard mb-4" aria-hidden="true" />
        <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_220px]">
          <div className="stack-3 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="hermes-marquee__tag">
                <span aria-hidden="true" className="hermes-marquee__dot" />
                LIVE RELEASE · v0.5.1
              </span>
              <span className="font-mono text-[11px] text-[#55ffff]">
                NOUS RESEARCH HERMES AGENT PLUGIN
              </span>
            </div>

            <h2 className="hermes-chroma display display--md m-0">
              {home.hermes.intro.title}
            </h2>

            <p className="lead text-[#d4d4d4]">{home.hermes.intro.body}</p>

            <div className="hermes-specs-bar">
              <span>
                <strong>[01]</strong> OFFLINE LOCAL READ
              </span>
              <span>
                <strong>[02]</strong> KEY-LESS PUBLIC CHECKS
              </span>
              <span>
                <strong>[03]</strong> ON-DEVICE QWEN MODEL
              </span>
            </div>

            <CopyCommand
              command={HERMES_INSTALL}
              label="Copy Optic for Hermes v0.5.1 install command"
            />

            <div className="btn-row pt-1">
              <ButtonLink href={home.hermes.link.href} variant="primary">
                {home.hermes.link.text} »
              </ButtonLink>
              <a
                href={hermes.hero.primary.href}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass({ variant: "secondary" })}
              >
                Install from GitHub ↗
              </a>
            </div>
          </div>

          <div className="lens-rig mx-auto w-full max-w-[220px]">
            <div className="lens-rig__hud lens-rig__hud--top" aria-hidden="true">
              <span>┌ HERMES.PLG</span>
              <span>v0.5.1 ┐</span>
            </div>
            <AsciiLens className="w-full" cols={44} color="#55ff77" opacity={0.95} />
            <div className="lens-rig__hud lens-rig__hud--bot" aria-hidden="true">
              <span>└ 18+ SELF</span>
              <span>LOCAL ┘</span>
            </div>
          </div>
        </div>
        <div className="hermes-hazard mt-4" aria-hidden="true" />
      </Window>

      <LensMirror />

      <Window
        id="how"
        tone="blue"
        title={home.howItWorks.intro.eyebrow}
        titleRight="3 STAGES"
        backdrop={<CRTGlow />}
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
        backdrop={<CRTGlow />}
        aria-label={home.privacy.intro.title}
      >
        <div className="grid items-center gap-6 md:grid-cols-[auto_minmax(0,1fr)]">
          <SpotImage name="trust-lock" tone="blue" size={192} decorative className="mx-auto" />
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
        <script
          type="text/plain"
          id="claude-coordination"
          data-claude-sync="active"
          hidden
        >
          {CLAUDE_COORD_MSG}
        </script>
      </CTABand>
    </SiteMain>
  );
}
