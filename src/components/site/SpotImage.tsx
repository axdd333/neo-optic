import Image from "next/image";
import { cn } from "@/lib/cn";
import manifest from "../../../public/images/site/manifest.json";
import { isLightTone, type WindowTone } from "./types";

export type SpotName =
  | "lens-career"
  | "lens-founder"
  | "lens-visa"
  | "lens-privacy"
  | "trust-lock"
  | "product-archive"
  | "partners-building"
  | "company-lens"
  | "empty-state";

interface ManifestEntry {
  name: string;
  file: string;
  fileDark: string;
  alt: string;
  width: number;
  height: number;
}

const ENTRIES = new Map((manifest as ManifestEntry[]).map((e) => [e.name, e]));

export interface SpotImageProps {
  name: SpotName;
  /** Tone of the surface it sits on: blue/black → white art, grey/white → black art. */
  tone?: WindowTone;
  /** Rendered square size in CSS px. Stick to 192 / 256 / 384 so the dither stays crisp. */
  size?: 128 | 192 | 256 | 384;
  /** Override the manifest alt text. */
  alt?: string;
  /** Purely decorative next to text that says the same thing → alt="". */
  decorative?: boolean;
  priority?: boolean;
  className?: string;
}

/**
 * Dithered engraving spot illustration from public/images/site. Picks the
 * light or dark variant for the window tone and renders at a fixed integer
 * size (the 768px source divides evenly into 384/256/192/128).
 */
export function SpotImage({
  name,
  tone = "blue",
  size = 256,
  alt,
  decorative,
  priority,
  className,
}: SpotImageProps) {
  const entry = ENTRIES.get(name);
  if (!entry) return null;
  const src = isLightTone(tone) ? entry.fileDark : entry.file;
  return (
    <Image
      src={src}
      alt={decorative ? "" : (alt ?? entry.alt)}
      width={size}
      height={size}
      priority={priority}
      sizes={`${size}px`}
      className={cn("spot-image", className)}
      style={{ width: size, height: size, maxWidth: "100%" }}
    />
  );
}
