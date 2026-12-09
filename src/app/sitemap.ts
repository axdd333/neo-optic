import type { MetadataRoute } from "next";
import { lensOrder, lenses, pageMeta } from "@/content";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tryoptic.cc";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" = "weekly") => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency,
    priority,
  });
  return [
    page(pageMeta.home.path, 1),
    page(pageMeta.product.path, 0.8),
    page(pageMeta.hermes.path, 0.8),
    ...lensOrder.map((id) => page(lenses[id].href, 0.7)),
    page(pageMeta.trust.path, 0.7),
    page(pageMeta.partners.path, 0.6),
    page(pageMeta.company.path, 0.5),
    page("/legal/privacy", 0.4, "monthly"),
    page("/legal/terms", 0.4, "monthly"),
    page("/legal/ccpa-certificate", 0.3, "monthly"),
  ];
}
