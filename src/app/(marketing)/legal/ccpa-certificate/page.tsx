import type { Metadata } from "next";
import { LegalPageShell } from "@/components/legal/LegalPageShell";

export const metadata: Metadata = {
  title: "Consumer Protection & Grievance Contact",
  description:
    "Optic's consumer protection commitments, zero-dark-pattern pledge, and Grievance Officer contact details.",
  alternates: { canonical: "/legal/ccpa-certificate" },
};

export default function CcpaCertificatePage() {
  return (
    <LegalPageShell
      kicker="Compliance & grievance"
      title="Consumer Protection &amp; Grievance Contact"
      updated="December 2026"
    >
      <section className="space-y-3">
        <h2 className="font-display text-[20px] font-medium text-[#F4F5F3]">
          1. Zero-dark-pattern waitlist commitment
        </h2>
        <p>
          In alignment with India CCPA E-Commerce Amendment Rules 2026 (Rule 4)
          and global consumer protection standards, Optic certifies that its
          waitlist and consent flows contain zero pre-checked consent boxes,
          zero fabricated scarcity counters, zero confirm-shaming copy, and
          unconditional one-click deletion.
        </p>
      </section>

      <section id="grievance" className="scroll-mt-28 space-y-3">
        <h2 className="font-display text-[20px] font-medium text-[#F4F5F3]">
          2. Grievance Officer &amp; privacy contact
        </h2>
        <div className="rounded-[12px] border border-[rgba(220,235,228,0.14)] bg-[#0C0F0E] p-5 text-[14px]">
          <p className="font-mono text-[11px] tracking-[0.12em] text-[#8FB0A0] uppercase">
            Designated grievance contact
          </p>
          <p className="mt-2 text-[#F4F5F3]">
            Optic Privacy &amp; Compliance Desk
          </p>
          <p className="mt-1 text-[#A5AAA7]">
            Email:{" "}
            <a
              href="mailto:privacy@tryoptic.cc"
              className="text-[#82C9B0] underline underline-offset-4"
            >
              privacy@tryoptic.cc
            </a>
          </p>
          <p className="mt-1 text-[#7A8781]">
            Response SLA: Acknowledgment within 24 hours; resolution within 15
            days.
          </p>
        </div>
      </section>
    </LegalPageShell>
  );
}
