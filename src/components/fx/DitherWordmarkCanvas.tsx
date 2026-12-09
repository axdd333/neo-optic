"use client";

import * as React from "react";
import { useLatest } from "./hooks";

interface Props {
  active: boolean;
  reduced: boolean;
  cell: number;
  color: string;
  text: string;
  textRef: React.RefObject<HTMLSpanElement | null>;
  visible: boolean;
  onReady: () => void;
}

// 8×8 Bayer matrix (ordered dither thresholds 0–63).
const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60,
  28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47,
  7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21,
].map((v) => (v + 0.5) / 64);

const FRAME_MS = 1000 / 15; // slow shimmer, low CPU
const SHADOW_PX = 6;

function parseHex(c: string): [number, number, number] {
  const h = c.replace("#", "");
  const n = Number.parseInt(h.length === 3 ? h.replace(/(.)/g, "$1$1") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** 2D-canvas ordered-dither renderer. Loaded only via next/dynamic. */
export default function DitherWordmarkCanvas({
  active,
  reduced,
  cell,
  color,
  text,
  textRef,
  visible,
  onReady,
}: Props) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const activeRef = useLatest(active);
  const controlRef = React.useRef<{ start: () => void; stop: () => void } | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const span = textRef.current;
    const ctx = canvas?.getContext("2d");
    const maskCanvas = document.createElement("canvas");
    const mctx = maskCanvas.getContext("2d", { willReadFrequently: true });
    if (!canvas || !host || !span || !ctx || !mctx) return;

    const [cr, cg, cb] = parseHex(color);
    let W = 0;
    let H = 0;
    let mask = new Uint8Array(0);
    let img: ImageData | null = null;
    const shadow = Math.max(1, Math.round(SHADOW_PX / cell));

    const layout = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h) return false;
      W = Math.ceil(w / cell);
      H = Math.ceil(h / cell);
      canvas.width = W;
      canvas.height = H;
      canvas.style.width = `${W * cell}px`;
      canvas.style.height = `${H * cell}px`;
      maskCanvas.width = W;
      maskCanvas.height = H;

      // Match the Times fallback's metrics so the swap is seamless.
      const cs = getComputedStyle(span);
      const fontPx = Number.parseFloat(cs.fontSize) || 160;
      const lhPx = Number.parseFloat(cs.lineHeight);
      const f = fontPx / cell;
      const L = (Number.isFinite(lhPx) ? lhPx : fontPx * 1.1) / cell;
      mctx.clearRect(0, 0, W, H);
      mctx.font = `${f}px ${cs.fontFamily}`;
      if ("letterSpacing" in mctx) {
        (mctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${-0.02 * f}px`;
      }
      mctx.textBaseline = "alphabetic";
      const m = mctx.measureText(text);
      const asc = m.fontBoundingBoxAscent || f * 0.891;
      const desc = m.fontBoundingBoxDescent || f * 0.216;
      const baseline = (L - (asc + desc)) / 2 + asc;
      mctx.fillStyle = "#000";
      mctx.fillText(text, span.offsetLeft / cell, span.offsetTop / cell + baseline);

      const data = mctx.getImageData(0, 0, W, H).data;
      mask = new Uint8Array(W * H);
      for (let i = 0; i < mask.length; i++) mask[i] = data[i * 4 + 3] ?? 0;
      img = ctx.createImageData(W, H);
      return true;
    };

    /* pointer "lens" */
    const pointer = { x: -999, y: -999, strength: 0, target: 0 };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = (e.clientX - r.left) / cell;
      pointer.y = (e.clientY - r.top) / cell;
      pointer.target = 1;
    };
    const onLeave = () => {
      pointer.target = 0;
    };

    let t = 0;
    let announced = false;
    const draw = () => {
      if (!img) return;
      const d = img.data;
      const R2 = 2 * (16 * (3 / cell)) ** 2;
      const hs = pointer.strength;
      for (let y = 0; y < H; y++) {
        const row = (y & 7) * 8;
        const swirl = Math.sin(y * 0.09 + t * 0.3) * 1.2;
        for (let x = 0; x < W; x++) {
          const i = y * W + x;
          const o = i * 4;
          const th = BAYER[row + (x & 7)] ?? 0.5;
          const a = (mask[i] ?? 0) / 255;
          if (a > 0.02) {
            const wave = reduced ? 0.5 : 0.5 + 0.5 * Math.sin(x * 0.06 - t * 0.5 + swirl);
            let v = a * (0.8 + 0.16 * wave);
            if (hs > 0.01) {
              const dx = x - pointer.x;
              const dy = y - pointer.y;
              v += hs * 0.35 * Math.exp(-(dx * dx + dy * dy) / R2) * a;
            }
            if (v > th) {
              d[o] = cr;
              d[o + 1] = cg;
              d[o + 2] = cb;
              d[o + 3] = 255;
              continue;
            }
          }
          const sx = x - shadow;
          const sy = y - shadow;
          const sa = sx >= 0 && sy >= 0 ? (mask[sy * W + sx] ?? 0) / 255 : 0;
          if (sa * 0.42 > th) {
            d[o] = 0;
            d[o + 1] = 0;
            d[o + 2] = 0;
            d[o + 3] = 120;
          } else {
            d[o + 3] = 0;
          }
        }
      }
      ctx.putImageData(img, 0, 0);
      if (!announced) {
        announced = true;
        onReady();
      }
    };

    let raf = 0;
    let last = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < FRAME_MS) return;
      const dt = last ? Math.min(0.2, (now - last) / 1000) : FRAME_MS / 1000;
      last = now;
      t += dt;
      pointer.strength += (pointer.target - pointer.strength) * Math.min(1, dt * 4);
      draw();
    };
    const start = () => {
      if (raf || reduced) return;
      last = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    controlRef.current = { start, stop };

    if (!reduced) {
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerleave", onLeave);
    }

    const ro = new ResizeObserver(() => {
      if (layout()) draw();
    });
    ro.observe(host);
    if (layout()) draw();
    if (activeRef.current) start();

    return () => {
      stop();
      ro.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      controlRef.current = null;
      maskCanvas.width = 0;
      maskCanvas.height = 0;
    };
  }, [cell, color, text, reduced, textRef, onReady, activeRef]);

  React.useEffect(() => {
    const c = controlRef.current;
    if (!c) return;
    if (active) c.start();
    else c.stop();
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fx-fade"
      style={{ opacity: visible ? 1 : 0 }}
    />
  );
}
