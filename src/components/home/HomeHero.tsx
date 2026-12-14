import Link from "next/link";
import { WaitlistForm } from "@/components/waitlist/WaitlistForm";
import { Window, TrustList, ButtonLink } from "@/components/site";
import { CRTGlow, ScrambleText } from "@/components/fx";
import { HeroLensRig } from "./HeroLensRig";
import { home } from "@/content";

/** OG Home hero: Times headline, waitlist form, live optical-HUD ASCII lens, and Claude's › trust row. */
export function HomeHero() {
  const { hero } = home;
  return (
    <Window
      id="top"
      tone="blue"
      aria-labelledby="hero-title"
      title={<ScrambleText text={hero.eyebrow} />}
      titleRight="18+ SELF-AUDIT"
      backdrop={<CRTGlow />}
      className="overflow-x-clip"
    >
      <div className="relative grid items-center gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)] lg:gap-8">
        <div className="relative z-[1] flex flex-col items-start gap-4">
          <h1 id="hero-title" className="display">
            {hero.title}
            <span aria-hidden="true" className="cursor-block">
              █
            </span>
          </h1>
          <p className="lead">{hero.body}</p>
          <div className="w-full pt-1">
            <WaitlistForm
              id="waitlist-form-hero"
              inputId="waitlist-email-hero"
              location="hero"
              buttonVariant="primary"
              submitLabel={hero.primary.text}
            />
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {hero.secondary ? (
              <ButtonLink href={hero.secondary.href} variant="ghost">
                {hero.secondary.text}
              </ButtonLink>
            ) : null}
            {hero.hermesNote ? (
              <Link href={hero.hermesNote.href}>
                ★ {hero.hermesNote.text} <span aria-hidden="true">→</span>
              </Link>
            ) : null}
          </div>
        </div>

        <HeroLensRig />
      </div>

      <TrustList items={[...hero.trust]} marker="›" />
    </Window>
  );
}
