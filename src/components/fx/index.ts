/**
 * Visual effects. Every heavy effect is a thin client wrapper that reserves
 * its box, renders a static fallback, and only `next/dynamic`-imports its
 * implementation (three.js / Vanta / canvas) once the box nears the viewport.
 */
export { AsciiLens, type AsciiLensProps } from "./AsciiLens";
export { VantaField, type VantaFieldProps, type VantaEffectName } from "./VantaField";
export { DitherWordmark, type DitherWordmarkProps } from "./DitherWordmark";
export {
  DataFlowDiagram,
  DEFAULT_DATAFLOW_LABELS,
  type DataFlowDiagramProps,
  type DataFlowLabels,
} from "./DataFlowDiagram";
export { ScrambleText, type ScrambleTextProps } from "./ScrambleText";
export { CRTGlow } from "./CRTGlow";
export { usePrefersReducedMotion } from "./hooks";
