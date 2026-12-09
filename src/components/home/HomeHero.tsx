import Link from "next/link";
import { WaitlistForm } from "@/components/waitlist/WaitlistForm";
import { Window, TrustList, ButtonLink } from "@/components/site";
import { AsciiLens, CRTGlow, ScrambleText } from "@/components/fx";
import { home } from "@/content";

/** Home hero: Times headline, waitlist form, and the signature ASCII lens. */
export function HomeHero() {
  const { hero } = home;
  return (
    <Window
      id="top"
      tone="blue"
      aria-labelledby="hero-title"
      title={<ScrambleText text={hero.eyebrow} />}
      backdrop={<CRTGlow />}
      className="overflow-x-clip"
    >
      <div className="relative grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
        <div className="relative z-[1] flex flex-col items-start gap-6 lg:py-4">
          <h1 id="hero-title" className="display">
            {hero.title}
            <span aria-hidden="true" className="cursor-block">
              █
            </span>
          </h1>
          <p className="lead">{hero.body}</p>
          <div className="w-full pt-2">
            <WaitlistForm
              id="waitlist-form-hero"
              inputId="waitlist-email-hero"
              location="hero"
              buttonVariant="primary"
              submitLabel={hero.primary.text}
            />
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {hero.secondary ? (
              <ButtonLink href={hero.secondary.href} variant="ghost">
                {hero.secondary.text}
              </ButtonLink>
            ) : null}
            {hero.hermesNote ? (
              <Link href={hero.hermesNote.href}>
                {hero.hermesNote.text} <span aria-hidden="true">→</span>
              </Link>
            ) : null}
          </div>
        </div>

        <AsciiLens className="absolute -right-16 -top-10 w-[300px] opacity-25 sm:w-[360px] lg:relative lg:right-auto lg:top-auto lg:w-full lg:max-w-[440px] lg:justify-self-end lg:opacity-90" />
      </div>

      <TrustList items={[...hero.trust]} />
    </Window>
  );
}
