import type { ReactNode } from "react";
import { HermesPopup, SiteFooter, SiteHeader } from "@/components/site";
import { footer, nav, navCta } from "@/content";

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader items={nav} cta={navCta} />
      {children}
      <SiteFooter
        groups={[...footer.groups]}
        tagline={footer.tagline}
        disclaimer={footer.disclaimer}
        statusLine={footer.legalLine}
      />
      <HermesPopup />
    </>
  );
}
