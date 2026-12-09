/**
 * Minimal typings for Vanta's prebuilt UMD effects. Vanta ships no types and
 * needs three@0.134 (installed under the npm alias `three-vanta`), which must
 * be passed in as the `THREE` option.
 */

declare namespace Vanta {
  interface Options {
    el: HTMLElement;
    THREE: unknown;
    mouseControls?: boolean;
    touchControls?: boolean;
    gyroControls?: boolean;
    minHeight?: number;
    minWidth?: number;
    scale?: number;
    scaleMobile?: number;
    color?: number;
    color2?: number;
    backgroundColor?: number;
    backgroundAlpha?: number;
    /* NET */
    points?: number;
    maxDistance?: number;
    spacing?: number;
    showDots?: boolean;
    /* DOTS */
    size?: number;
    showLines?: boolean;
    /* WAVES */
    shininess?: number;
    waveHeight?: number;
    waveSpeed?: number;
    zoom?: number;
  }

  interface Effect {
    destroy(): void;
    resize(): void;
    setOptions(options: Partial<Options>): void;
    /** Internal rAF id (used to pause). */
    req?: number;
    /** Internal rAF loop (used to resume). */
    animationLoop?: () => void;
    prevNow?: number;
    renderer?: {
      setPixelRatio(ratio: number): void;
      dispose?(): void;
      forceContextLoss?(): void;
    } | null;
  }

  type Factory = (options: Options) => Effect;
}

declare module "vanta/dist/vanta.net.min" {
  const NET: Vanta.Factory;
  export default NET;
}

declare module "vanta/dist/vanta.dots.min" {
  const DOTS: Vanta.Factory;
  export default DOTS;
}

declare module "vanta/dist/vanta.waves.min" {
  const WAVES: Vanta.Factory;
  export default WAVES;
}

declare module "three-vanta" {
  /** three@0.134 — untyped on purpose; it is only handed to Vanta. */
  const THREE: { readonly [key: string]: unknown };
  export = THREE;
}
