import type { Metadata } from "next";
import type { PageMeta } from "@/content";

/** Page metadata from a content module. Titles are complete, so skip the "%s | Optic" template. */
export function toMetadata(meta: PageMeta): Metadata {
  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: { canonical: meta.path },
    openGraph: { title: meta.title, description: meta.description, url: meta.path },
    twitter: { title: meta.title, description: meta.description },
  };
}
