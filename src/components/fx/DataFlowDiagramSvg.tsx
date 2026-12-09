"use client";

import * as React from "react";
import { useLatest } from "./hooks";
import type { DataFlowLabels } from "./DataFlowDiagram";

/* ── geometry ───────────────────────────────────────────────────────────── */
interface Geo {
  horizontal: boolean;
  vb: [number, number];
  font: number;
  browser: { x: number; y: number; w: number; h: number };
  analysis: { x: number; y: number; w: number; h: number };
  lane: number; // fixed cross-axis coordinate of the packet lane
  nodes: number[]; // along-axis centres of the five stages
  node: { w: number; h: number; cross: number }; // label boxes
  gate: number;
  end: number;
  dropAt: number; // stage index where DMs fall out
  redactAt: number;
  dropDepth: number;
  wire: { x: number; y: number; max: number };
  dropped: { x: number; y: number; max: number };
  retained: { x: number; y: number; max: number };
}

const H_GEO: Geo = {
  horizontal: true,
  vb: [960, 380],
  font: 13,
  browser: { x: 12, y: 32, w: 576, h: 320 },
  analysis: { x: 708, y: 32, w: 240, h: 320 },
  lane: 208,
  nodes: [74, 188, 302, 416, 524],
  node: { w: 100, h: 40, cross: 122 },
  gate: 588,
  end: 828,
  dropAt: 2,
  redactAt: 3,
  dropDepth: 96,
  wire: { x: 648, y: 150, max: 12 },
  dropped: { x: 302, y: 330, max: 32 },
  retained: { x: 828, y: 290, max: 22 },
};

const V_GEO: Geo = {
  horizontal: false,
  vb: [360, 600],
  font: 11.5,
  browser: { x: 12, y: 20, w: 336, h: 404 },
  analysis: { x: 12, y: 500, w: 336, h: 88 },
  lane: 236,
  nodes: [68, 140, 212, 284, 356],
  node: { w: 150, h: 34, cross: 104 },
  gate: 424,
  end: 544,
  dropAt: 2,
  redactAt: 3,
  dropDepth: 84,
  wire: { x: 118, y: 458, max: 22 },
  dropped: { x: 300, y: 250, max: 10 },
  retained: { x: 104, y: 552, max: 20 },
};

const at = (g: Geo, along: number, cross: number): [number, number] =>
  g.horizontal ? [along, cross] : [cross, along];

function wrap(text: string, max: number): string[] {
  const lines: string[] = [];
  let cur = "";
  for (const word of text.split(/\s+/)) {
    if (cur && (cur + " " + word).length > max) {
      lines.push(cur);
      cur = word;
    } else cur = cur ? `${cur} ${word}` : word;
  }
  if (cur) lines.push(cur);
  return lines;
}

/* ── simulation ─────────────────────────────────────────────────────────── */
type Kind = "post" | "dm";
interface Packet {
  alive: boolean;
  kind: Kind;
  s: number;
  fall: number; // seconds since it started falling (DMs)
  fade: number; // 0..1
  hidden: boolean; // names hidden
  passed: boolean;
}

const POOL = 24;
const SPEED = 78; // px/s along the lane
const CYCLE = 7; // s; gate opens near the end of each cycle
const OPEN_FROM = 5.1;
const OPEN_TO = 6.9;
const GAP = 17;

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createSim(g: Geo) {
  const rnd = mulberry32(7);
  const packets: Packet[] = Array.from({ length: POOL }, () => ({
    alive: false,
    kind: "post",
    s: 0,
    fall: 0,
    fade: 0,
    hidden: false,
    passed: false,
  }));
  const startS = g.nodes[0]! - 34;
  const dropS = g.nodes[g.dropAt]!;
  const hideS = g.nodes[g.redactAt]!;
  let clock = 0;
  let spawnIn = 0;

  const state = { open: false, pressed: false };

  const step = (dt: number) => {
    clock += dt;
    const phase = clock % CYCLE;
    state.open = phase > OPEN_FROM && phase < OPEN_TO;
    state.pressed = phase > OPEN_FROM - 0.35 && phase < OPEN_FROM + 0.25;

    spawnIn -= dt;
    if (spawnIn <= 0) {
      spawnIn = 0.8 + rnd() * 0.6;
      const p = packets.find((q) => !q.alive);
      if (p) {
        p.alive = true;
        p.kind = rnd() < 0.3 ? "dm" : "post";
        p.s = startS;
        p.fall = 0;
        p.fade = 0;
        p.hidden = false;
        p.passed = false;
      }
    }

    // Lane packets: front-most first so the queue at the gate stacks up.
    const lane = packets
      .filter((p) => p.alive && p.fall === 0)
      .sort((a, b) => b.s - a.s);
    let limit = Infinity;
    for (const p of lane) {
      let next = p.s + SPEED * dt;
      if (!p.passed) {
        const stop = state.open ? Infinity : g.gate - 12;
        next = Math.min(next, limit, stop);
        if (next > g.gate) p.passed = true;
        limit = next - GAP;
      } else if (next >= g.end) {
        next = g.end;
        p.fade += dt * 1.4;
      }
      p.s = Math.max(p.s, next);
      if (p.kind === "dm" && p.s >= dropS) p.fall = 0.0001;
      if (p.kind === "post" && p.s >= hideS) p.hidden = true;
      if (p.fade >= 1) p.alive = false;
    }

    for (const p of packets) {
      if (!p.alive || p.fall === 0) continue;
      p.fall += dt;
      p.fade = Math.min(1, p.fall / 1.3);
      if (p.fade >= 1) p.alive = false;
    }
  };

  return { packets, state, step };
}

/* ── component ──────────────────────────────────────────────────────────── */
interface Props {
  active: boolean;
  labels: DataFlowLabels;
}

const WIDE_QUERY = "(min-width: 720px)";
function subscribeWide(cb: () => void) {
  const mq = window.matchMedia(WIDE_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export default function DataFlowDiagramSvg({ active, labels }: Props) {
  const wide = React.useSyncExternalStore(
    subscribeWide,
    () => window.matchMedia(WIDE_QUERY).matches,
    () => true
  );
  const g = wide ? H_GEO : V_GEO;
  const packetRefs = React.useRef<Array<SVGGElement | null>>([]);
  const gateRef = React.useRef<SVGGElement>(null);
  const approveRef = React.useRef<SVGGElement>(null);
  const activeRef = useLatest(active);
  const controlRef = React.useRef<{ start: () => void; stop: () => void } | null>(null);

  React.useEffect(() => {
    const sim = createSim(g);
    const dropS = g.nodes[g.dropAt]!;
    const kinds: string[] = [];

    const paint = () => {
      sim.packets.forEach((p, i) => {
        const el = packetRefs.current[i];
        if (!el) return;
        if (!p.alive) {
          el.setAttribute("opacity", "0");
          return;
        }
        const fallOffset = p.fall > 0 ? Math.min(g.dropDepth, 0.5 * 160 * p.fall * p.fall) : 0;
        const [x, y] = at(g, p.fall > 0 ? dropS : p.s, g.lane + fallOffset);
        el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
        el.setAttribute("opacity", (1 - p.fade).toFixed(2));
        const kind = p.kind === "dm" ? "dm" : p.hidden ? "hidden" : "post";
        if (kinds[i] !== kind) {
          kinds[i] = kind;
          el.setAttribute("data-kind", kind);
        }
      });
      const gate = gateRef.current;
      if (gate) {
        const lift = sim.state.open ? -28 : 0;
        gate.setAttribute("transform", g.horizontal ? `translate(0 ${lift})` : `translate(${lift} 0)`);
        gate.setAttribute("data-open", String(sim.state.open));
      }
      approveRef.current?.setAttribute("data-pressed", String(sim.state.pressed));
    };

    // Warm up deterministically so the first (and reduced-motion) frame
    // already shows a queue, a falling DM and an excerpt mid-review.
    for (let i = 0; i < 166; i++) sim.step(1 / 30);
    paint();

    let raf = 0;
    let last = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60;
      last = now;
      sim.step(dt);
      paint();
    };
    const start = () => {
      if (raf) return;
      last = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    controlRef.current = { start, stop };
    if (activeRef.current) start();
    return () => {
      stop();
      controlRef.current = null;
    };
  }, [g, activeRef]);

  React.useEffect(() => {
    const c = controlRef.current;
    if (!c) return;
    if (active) c.start();
    else c.stop();
  }, [active]);

  const [vw, vh] = g.vb;
  const f = g.font;
  const lineH = f * 1.35;
  const [laneA0, laneA1] = [g.nodes[0]! - 40, g.end];
  const [lx0, ly0] = at(g, laneA0, g.lane);
  const [lx1, ly1] = at(g, g.gate, g.lane);
  const [wx0, wy0] = at(g, g.gate, g.lane);
  const [wx1, wy1] = at(g, laneA1, g.lane);

  const legend = (
    box: { x: number; y: number; w: number },
    text: string,
    key: string
  ) => {
    const w = text.length * f * 0.62 + 16;
    return (
      <g key={key}>
        <rect x={box.x + box.w / 2 - w / 2} y={box.y - lineH / 2} width={w} height={lineH} fill="var(--surface)" />
        <text x={box.x + box.w / 2} y={box.y + f * 0.35} textAnchor="middle" fontWeight={600} fill="var(--ink)">
          {text}
        </text>
      </g>
    );
  };

  const multiline = (
    spec: { x: number; y: number; max: number },
    text: string,
    fill: string,
    anchor: "middle" | "start" = "middle"
  ) =>
    wrap(text, spec.max).map((line, i) => (
      <text key={line + i} x={spec.x} y={spec.y + i * lineH} textAnchor={anchor} fill={fill}>
        {line}
      </text>
    ));

  return (
    <svg viewBox={`0 0 ${vw} ${vh}`} aria-hidden="true" focusable="false" fontSize={f}>
      <style>{`
        .df-pk rect.body{fill:var(--link)}
        .df-pk rect.bar{opacity:0}
        .df-pk[data-kind="dm"] rect.body{fill:var(--accent);transform:rotate(45deg)}
        .df-pk[data-kind="hidden"] rect.body{fill:var(--ink)}
        .df-pk[data-kind="hidden"] rect.bar{opacity:1}
        .df-approve .face{transition:transform 80ms linear}
        .df-approve[data-pressed="true"] .face{transform:translate(3px,3px)}
        .df-approve[data-pressed="true"] .shadow{opacity:0}
      `}</style>

      {/* boxes: double rule like the windows */}
      {[g.browser, g.analysis].map((b, i) => (
        <g key={i} fill="none" stroke="var(--ink)">
          <rect x={b.x} y={b.y} width={b.w} height={b.h} strokeWidth={1} />
          <rect x={b.x + 4} y={b.y + 4} width={b.w - 8} height={b.h - 8} strokeWidth={1} />
        </g>
      ))}
      {legend(g.browser, labels.browser, "lb")}
      {legend(g.analysis, labels.analysis, "la")}

      {/* lane */}
      <line x1={lx0} y1={ly0} x2={lx1} y2={ly1} stroke="var(--rule)" strokeDasharray="2 5" />
      <line x1={wx0} y1={wy0} x2={wx1} y2={wy1} stroke="var(--rule)" strokeDasharray="2 5" />

      {/* stages */}
      {g.nodes.map((s, i) => {
        const [cx, cy] = at(g, s, g.node.cross);
        const [tx, ty] = at(g, s, g.lane);
        const isGate = i === g.nodes.length - 1;
        const x = cx - g.node.w / 2;
        const y = cy - g.node.h / 2;
        const label = labels.stages[i] ?? "";
        const stub = g.horizontal
          ? { x1: cx, y1: y + g.node.h, x2: tx, y2: ty - 12 }
          : { x1: x + g.node.w, y1: cy, x2: tx - 12, y2: ty };
        if (isGate) {
          return (
            <g key={i}>
              <line {...stub} stroke="var(--rule)" />
              <g ref={approveRef} className="df-approve" data-pressed="false">
                <rect className="shadow" x={x + 5} y={y + 5} width={g.node.w} height={g.node.h} fill="rgba(0,0,0,.5)" />
                <g className="face">
                  <rect x={x} y={y} width={g.node.w} height={g.node.h} fill="var(--green)" stroke="#fff" strokeWidth={1} />
                  <text x={cx} y={cy + f * 0.35} textAnchor="middle" fill="#fff" fontWeight={700}>
                    {label}
                  </text>
                </g>
              </g>
            </g>
          );
        }
        return (
          <g key={i}>
            <line {...stub} stroke="var(--rule)" />
            <rect x={x} y={y} width={g.node.w} height={g.node.h} fill="none" stroke="var(--ink)" strokeWidth={1} />
            <text x={cx} y={cy + f * 0.35} textAnchor="middle" fill="var(--ink)">
              {label}
            </text>
          </g>
        );
      })}

      {/* where private messages stay */}
      {multiline(g.dropped, labels.dropped, "var(--accent)")}

      {/* the wire + the gate on the device boundary */}
      {multiline(g.wire, labels.wire, "var(--ink)")}
      <g ref={gateRef} data-open="false">
        {g.horizontal ? (
          <rect x={g.gate - 3} y={g.lane - 22} width={6} height={44} fill="var(--ink)" />
        ) : (
          <rect x={g.lane - 22} y={g.gate - 3} width={44} height={6} fill="var(--ink)" />
        )}
      </g>

      {multiline(g.retained, labels.retained, "var(--muted)")}

      {/* packets */}
      {Array.from({ length: POOL }, (_, i) => (
        <g
          key={i}
          ref={(el) => {
            packetRefs.current[i] = el;
          }}
          className="df-pk"
          opacity={0}
        >
          <rect className="body" x={-5} y={-5} width={10} height={10} />
          <rect className="bar" x={-5} y={-1.5} width={10} height={3} fill="var(--surface)" />
        </g>
      ))}
    </svg>
  );
}
