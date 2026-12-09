"use client";

import * as React from "react";
import * as THREE from "three";
import { AsciiEffect } from "three/examples/jsm/effects/AsciiEffect.js";
import { cappedDpr, useLatest } from "./hooks";

interface Props {
  active: boolean;
  cols: number;
  followPointer: boolean;
  onReady: () => void;
  visible: boolean;
}

const RAMP = " .:-=+*#%@";
const FRAME_MS = 1000 / 30; // ASCII does not need 60fps

/** three.js + AsciiEffect implementation. Loaded only via next/dynamic. */
export default function AsciiLensCanvas({ active, cols, followPointer, onReady, visible }: Props) {
  const mountRef = React.useRef<HTMLDivElement>(null);
  const activeRef = useLatest(active);
  const controlRef = React.useRef<{ start: () => void; stop: () => void } | null>(null);

  React.useEffect(() => {
    const mount = mountRef.current;
    const host = mount?.parentElement;
    if (!mount || !host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: "low-power",
      });
    } catch {
      return; // No WebGL: the static ASCII frame stays.
    }
    renderer.setClearColor(0x000000, 1);

    /* ── scene ─────────────────────────────────────────────────────────── */
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
    camera.position.set(0, 0, 6.6);

    scene.add(new THREE.AmbientLight(0xffffff, 0.15));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(-2.2, 2.8, 3.4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xffffff, 0.6);
    rim.position.set(2.5, -1.8, 1.5);
    scene.add(rim);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(x: T) => {
      disposables.push(x);
      return x;
    };

    const rig = new THREE.Group();
    scene.add(rig);

    const lensMat = track(
      new THREE.MeshPhongMaterial({ color: 0xbbbbbb, specular: 0xffffff, shininess: 70 })
    );
    const lens = new THREE.Mesh(track(new THREE.SphereGeometry(0.95, 48, 32)), lensMat);
    lens.scale.set(1, 1, 0.45);
    rig.add(lens);

    const darkMat = track(new THREE.MeshBasicMaterial({ color: 0x000000 }));
    const pupil = new THREE.Mesh(track(new THREE.CircleGeometry(0.27, 40)), darkMat);
    pupil.position.z = 0.95 * 0.45 + 0.004;
    rig.add(pupil);

    const irisMat = track(new THREE.MeshBasicMaterial({ color: 0x444444 }));
    for (const [radius, z] of [
      [0.55, 0.35],
      [0.75, 0.265],
    ] as const) {
      const ring = new THREE.Mesh(track(new THREE.TorusGeometry(radius, 0.02, 6, 72)), irisMat);
      ring.position.z = z;
      rig.add(ring);
    }

    const bezelMat = track(
      new THREE.MeshPhongMaterial({ color: 0xdddddd, specular: 0xffffff, shininess: 40 })
    );
    rig.add(new THREE.Mesh(track(new THREE.TorusGeometry(1.22, 0.14, 20, 96)), bezelMat));

    const cage = new THREE.Group();
    scene.add(cage);
    const cageLines = new THREE.LineSegments(
      track(new THREE.EdgesGeometry(track(new THREE.IcosahedronGeometry(1.75, 1)))),
      track(new THREE.LineBasicMaterial({ color: 0x9a9a9a }))
    );
    cage.add(cageLines);
    const orbit = new THREE.Mesh(
      track(new THREE.TorusGeometry(1.75, 0.012, 4, 128)),
      track(new THREE.MeshBasicMaterial({ color: 0x888888 }))
    );
    orbit.rotation.x = 1.25;
    cage.add(orbit);

    /* ── ASCII effect (rebuilt when the box size changes) ──────────────── */
    let effect: AsciiEffect | null = null;
    let size = { w: 0, h: 0 };
    const monoFamily = getComputedStyle(host).fontFamily;

    const build = (w: number, h: number) => {
      if (w < 8 || h < 8) return;
      size = { w, h };
      const res = cols / w;
      if (effect) effect.domElement.remove();
      // Render the WebGL buffer at ~2x the character grid: cheap and keeps
      // thin lines from aliasing away. Never above the DPR cap.
      renderer.setPixelRatio(Math.min(cappedDpr(), Math.max(0.2, res * 2)));
      effect = new AsciiEffect(renderer, RAMP, { invert: true, resolution: res });
      effect.setSize(w, h);
      const table = effect.domElement.querySelector("table");
      if (table) {
        // AsciiEffect assumes Courier metrics; we use the UI mono (0.6em advance).
        table.style.fontFamily = monoFamily;
        table.style.letterSpacing = `${-0.2 / res}px`;
      }
      effect.domElement.style.cursor = "";
      mount.appendChild(effect.domElement);

      camera.aspect = w / h;
      // Keep the cage (r≈1.9) inside the shorter side.
      const halfH = camera.aspect >= 1 ? 2.05 : 2.05 / camera.aspect;
      camera.fov = 2 * Math.atan(halfH / camera.position.z) * (180 / Math.PI);
      camera.updateProjectionMatrix();
    };

    /* ── pointer + loop ─────────────────────────────────────────────────── */
    const target = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = host.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      target.y = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth / 2)));
      target.x = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight / 2)));
    };

    let raf = 0;
    let last = 0;
    let t = 0;
    let announced = false;

    const draw = () => {
      if (!effect) return;
      effect.render(scene, camera);
      if (!announced) {
        announced = true;
        onReady();
      }
    };

    const step = (dt: number) => {
      t += dt;
      const ease = 1 - Math.pow(0.04, dt); // frame-rate independent smoothing
      const ty = target.y * 0.5 + Math.sin(t * 0.22) * 0.32;
      const tx = target.x * 0.32 + Math.sin(t * 0.17 + 1.3) * 0.1;
      rig.rotation.y += (ty - rig.rotation.y) * ease;
      rig.rotation.x += (tx - rig.rotation.x) * ease;
      rig.rotation.z = Math.sin(t * 0.1) * 0.05;
      cage.rotation.y += dt * 0.1;
      cage.rotation.x = Math.sin(t * 0.08) * 0.25;
      pupil.scale.setScalar(1 + 0.06 * Math.sin(t * 0.6));
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < FRAME_MS) return;
      const dt = last ? Math.min(0.1, (now - last) / 1000) : FRAME_MS / 1000;
      last = now;
      step(dt);
      draw();
    };

    const start = () => {
      if (raf) return;
      last = 0;
      raf = requestAnimationFrame(loop);
      if (followPointer) window.addEventListener("pointermove", onPointer, { passive: true });
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      window.removeEventListener("pointermove", onPointer);
    };
    controlRef.current = { start, stop };

    const ro = new ResizeObserver((entries) => {
      const box = entries[0]?.contentRect;
      if (!box) return;
      const w = Math.round(box.width);
      const h = Math.round(box.height);
      if (Math.abs(w - size.w) < 2 && Math.abs(h - size.h) < 2) return;
      build(w, h);
      draw();
    });
    ro.observe(host);

    build(host.clientWidth, host.clientHeight);
    step(0.016);
    draw();
    if (activeRef.current) start();

    return () => {
      stop();
      ro.disconnect();
      controlRef.current = null;
      effect?.domElement.remove();
      effect = null;
      for (const d of disposables) d.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, [cols, followPointer, onReady, activeRef]);

  React.useEffect(() => {
    const c = controlRef.current;
    if (!c) return;
    if (active) c.start();
    else c.stop();
  }, [active]);

  return (
    <div
      ref={mountRef}
      className="ascii-lens__live fx-fade"
      style={{ opacity: visible ? 1 : 0 }}
    />
  );
}
