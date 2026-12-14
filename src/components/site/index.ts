/**
 * Optic site kit — retro (Turbo Vision / old Curve DAO) components.
 * Styling lives in src/app/globals.css (@layer components).
 */
export { Window, Panel, type WindowProps, type PanelProps } from "./Window";
export {
  Button,
  ButtonLink,
  buttonClass,
  type ButtonProps,
  type ButtonLinkProps,
  type ButtonVariant,
  type ButtonSize,
} from "./Button";
export { Eyebrow, SectionTitle, Prose, type EyebrowProps, type SectionTitleProps, type ProseProps } from "./Text";
export {
  KeyValue,
  StatRow,
  StepList,
  FindingList,
  FAQ,
  ComparisonTable,
  type KeyValueProps,
  type StatRowProps,
  type StepItem,
  type StepListProps,
  type FAQItem,
  type FAQProps,
  type ComparisonCell,
  type ComparisonTableProps,
} from "./Data";
export { FeatureGrid, type FeatureItem, type FeatureGridProps } from "./FeatureGrid";
export { SpotImage, type SpotImageProps, type SpotName } from "./SpotImage";
export { CTABand, type CTABandProps } from "./CTABand";
export { PageHero, TrustList, type PageHeroProps } from "./PageHero";
export { Breadcrumb, dosName, type BreadcrumbItem, type BreadcrumbProps } from "./Breadcrumb";
export { SampleReading, type SampleReadingProps } from "./SampleReading";
export { SiteHeader, DEFAULT_NAV, DEFAULT_NAV_CTA, type SiteHeaderProps } from "./SiteHeader";
export { SiteFooter, DEFAULT_FOOTER_GROUPS, type SiteFooterProps } from "./SiteFooter";
export { SiteMain } from "./SiteMain";
export { HermesMarquee, HermesPopup, openHermesPopup } from "./HermesBroadcast";
export { LiveStatusBar, type LiveStatusBarProps } from "./LiveStatusBar";
export { CopyCommand, type CopyCommandProps } from "./CopyCommand";
export * from "./types";
