"use client";

import * as React from "react";
import { MAX_DPR, useLatest } from "./hooks";
import type { VantaEffectName } from "./VantaField";

const LOADERS: Record<VantaEffectName, () => Promise<{ default: Vanta.Factory }>> = {
  net: () => import("vanta/dist/vanta.net.min"),
  dots: () => import("vanta/dist/vanta.dots.min"),
  waves: () => import("vanta/dist/vanta.waves.min"),
};

/** Per-effect quiet defaults, tuned for a 1088px hero window. */
const QUIET: Record<VantaEffectName, Partial<Vanta.Options>> = {
  net: { points: 7, maxDistance: 19, spacing: 19, showDots: true },
  dots: { size: 2.2, spacing: 34, showLines: false },
  waves: { shininess: 12, waveHeight: 9, waveSpeed: 0.35, zoom: 0.9 },
};

const hex = (c: string | undefined) =>
  c ? Number.parseInt(c.replace("#", ""), 16) : undefined;

interface Props {
  active: boolean;
  reduced: boolean;
  effect: VantaEffectName;
  color: string;
  color2?: string;
  backgroundColor: string;
  options?: Record<string, number | boolean>;
  onReady: () => void;
}

/** Vanta implementation. Loaded only via next/dynamic. */
export default function VantaFieldCanvas({
  active,
  reduced,
  effect,
  color,
  color2,
  backgroundColor,
  options,
  onReady,
}: Props) {
  const elRef = React.useRef<HTMLDivElement>(null);
  const instRef = React.useRef<Vanta.Effect | null>(null);
  const activeRef = useLatest(active);
  const optionsKey = JSON.stringify(options ?? {});

  const pause = React.useCallback(() => {
    const inst = instRef.current;
    if (inst?.req) {
      cancelAnimationFrame(inst.req);
      inst.req = 0;
    }
  }, []);

  const resume = React.useCallback(() => {
    const inst = instRef.current;
    if (inst && !inst.req && inst.animationLoop) {
      inst.prevNow = undefined;
      inst.animationLoop();
    }
  }, []);

  React.useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    let disposed = false;
    let settle = 0;

    void (async () => {
      const [mod, THREE] = await Promise.all([LOADERS[effect](), import("three-vanta")]);
      if (disposed) return;
      // Vanta sets pixelRatio = devicePixelRatio / scale → cap at MAX_DPR.
      const scale = Math.max(1, (window.devicePixelRatio || 1) / MAX_DPR);
      try {
        instRef.current = mod.default({
          el,
          THREE,
          mouseControls: !reduced,
          touchControls: false,
          gyroControls: false,
          minHeight: 120,
          minWidth: 120,
          scale,
          scaleMobile: scale,
          color: hex(color),
          ...(color2 ? { color2: hex(color2) } : {}),
          backgroundColor: hex(backgroundColor),
          ...QUIET[effect],
          ...(JSON.parse(optionsKey) as Partial<Vanta.Options>),
        });
      } catch {
        return; // No WebGL: the window background simply shows through.
      }
      onReady();
      // Reduced motion / offscreen: keep one rendered frame, then stop.
      settle = requestAnimationFrame(() => {
        settle = requestAnimationFrame(() => {
          if (reduced || !activeRef.current) pause();
        });
      });
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(settle);
      const inst = instRef.current;
      instRef.current = null;
      if (inst) {
        // Vanta's destroy() leaves the GL context alive; release it too.
        const renderer = inst.renderer;
        inst.destroy();
        renderer?.dispose?.();
        renderer?.forceContextLoss?.();
      }
    };
  }, [effect, color, color2, backgroundColor, optionsKey, reduced, onReady, pause, activeRef]);

  React.useEffect(() => {
    if (active) resume();
    else pause();
  }, [active, pause, resume]);

  return <div ref={elRef} />;
}
