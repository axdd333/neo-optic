"use client";

import * as React from "react";
import { AsciiLens } from "@/components/fx";

/** Live pointer-tracking optical HUD wrapping the OG rotating 3D ASCII lens. */
export function HeroLensRig() {
  const [coords, setCoords] = React.useState<{ x: string; y: string }>({ x: "050", y: "050" });

  React.useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const rx = Math.round((e.clientX / Math.max(1, window.innerWidth)) * 100);
      const ry = Math.round((e.clientY / Math.max(1, window.innerHeight)) * 100);
      setCoords({
        x: String(rx).padStart(3, "0"),
        y: String(ry).padStart(3, "0"),
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="lens-rig relative z-[1] mx-auto w-full max-w-[360px] lg:mx-0 lg:justify-self-end">
      <div className="lens-rig__hud lens-rig__hud--top" aria-hidden="true">
        <span>┌ LENS.DRV</span>
        <span>
          X:{coords.x} Y:{coords.y} ┐
        </span>
      </div>
      <AsciiLens className="w-full" cols={56} color="#55ffff" opacity={0.94} />
      <div className="lens-rig__hud lens-rig__hud--bot" aria-hidden="true">
        <span>└ LOCAL-FIRST</span>
        <span>NO PASSWORDS ┘</span>
      </div>
    </div>
  );
}
