import type { Metadata } from "next";
import { LegalPageShell } from "@/components/legal/LegalPageShell";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms governing the Optic waitlist, 18+ eligibility, and first-party informational self-audit boundaries.",
  alternates: { canonical: "/legal/terms" },
};

export default function TermsOfServicePage() {
  return (
    <LegalPageShell
      kicker="Terms of service"
      title="Terms of Service"
      updated="December 2026"
    >
      <section className="space-y-3">
        <h2 className="font-display text-[20px] font-medium text-[#F4F5F3]">
          1. Adults 18+ only
        </h2>
        <p>
          Optic is strictly for individuals aged 18 and older. By joining the
          waitlist or requesting early access, you confirm that you are at least
          18 years old.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-[20px] font-medium text-[#F4F5F3]">
          2. First-party self-audit use only
        </h2>
        <p>
          Optic is designed exclusively for individuals reviewing their own
          digital footprint. Using Optic for third-party surveillance,
          unauthorized background checks, or screening other people without their
          direct ownership is strictly prohibited.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-[20px] font-medium text-[#F4F5F3]">
          3. Informational guidance — not legal or hiring advice
        </h2>
        <p>
          Optic provides informational self-audit previews and clarity
          recommendations. Optic does not provide legal, immigration, or career
          counsel and cannot guarantee or predict hiring, investment, or visa
          outcomes.
        </p>
      </section>
    </LegalPageShell>
  );
}
