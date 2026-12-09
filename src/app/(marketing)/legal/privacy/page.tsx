import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageShell } from "@/components/legal/LegalPageShell";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "How Optic handles early-access waitlist data, 1-click deletion, and on-device privacy boundaries.",
  alternates: { canonical: "/legal/privacy" },
};

export default function PrivacyNoticePage() {
  return (
    <LegalPageShell
      kicker="Privacy notice"
      title="Privacy Notice"
      updated="December 2026"
    >
      <section className="space-y-3">
        <h2 className="font-display text-[20px] font-medium text-[#F4F5F3]">
          1. Waitlist data we collect
        </h2>
        <p>
          When you join the Optic early-access cohort, we collect only your email
          address, your confirmation that you are 18 or older, and optional
          preferences you choose to share (context lens, region, account type,
          and optional goal note). If you arrived from an invite or campaign link,
          we store the referral code and campaign tag.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-[20px] font-medium text-[#F4F5F3]">
          2. Zero data monetization &amp; no third-party ad trackers
        </h2>
        <p>
          Optic never sells, rents, or brokers your email address. Our waitlist
          pages use zero third-party advertising trackers or cross-site tracking
          cookies.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-[20px] font-medium text-[#F4F5F3]">
          3. On-device privacy boundary
        </h2>
        <p>
          During waitlist registration, Optic never asks for your social media
          passwords or session cookies. When Optic launches, your raw social
          exports stay on your device, private messages are excluded, and you
          review cleaned excerpts before any analysis runs.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-[20px] font-medium text-[#F4F5F3]">
          4. One-click unsubscribe &amp; deletion
        </h2>
        <p>
          Every confirmation email includes a one-click unsubscribe link that
          immediately deletes your waitlist record from our database. For
          privacy requests or India DPDP / global data deletion inquiries, see
          our{" "}
          <Link
            href="/legal/ccpa-certificate"
            className="text-[#82C9B0] underline underline-offset-4 hover:text-[#A4EFD3]"
          >
            Self-Audit &amp; Grievance Contact
          </Link>
          .
        </p>
      </section>
    </LegalPageShell>
  );
}
