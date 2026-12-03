"use client";

import { useEffect, useRef } from "react";

const N = 1600;
const TAU = Math.PI * 2;
type P = [number, number, number];

/* One shape for each area in the hero sentence. Some of them keep moving. */
const shapes: ((i: number, t: number) => P)[] = [
  // backend systems: stacked service layers
  (i) => {
    const layer = i % 5;
    const k = Math.floor(i / 5);
    return [((k % 20) / 19 - 0.5) * 1.5, (layer - 2) * 0.36, (Math.floor(k / 20) / 15 - 0.5) * 1.15];
  },
  // Solana infrastructure: a network of nodes with an orbit
  (i, t) => {
    if (i % 6 === 0) {
      const a = (i / N) * TAU + t * 0.5;
      return [Math.cos(a) * 1.28, Math.sin(a) * 0.34, Math.sin(a) * 1.2];
    }
    const y = 1 - (2 * (i + 0.5)) / N;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.399963;
    return [Math.cos(a) * r * 0.88, y * 0.88, Math.sin(a) * r * 0.88];
  },
  // real-time data pipelines: braided streams that flow
  (i, t) => {
    const strand = i % 8;
    const u = (((Math.floor(i / 8) / (N / 8) + t * 0.07) % 1) - 0.5) * 2;
    const a = (strand / 8) * TAU + u * 3.4;
    const r = 0.16 + 0.4 * u * u;
    return [u * 1.35, Math.sin(a) * r, Math.cos(a) * r];
  },
  // developer platforms: a surface that responds
  (i, t) => {
    const x = ((i % 40) / 39 - 0.5) * 2.1;
    const z = (Math.floor(i / 40) / 39 - 0.5) * 2.1;
    return [x, Math.sin(Math.hypot(x, z) * 5.5 - t * 2.4) * 0.2, z];
  },
];

export function Morph({ shape }: { shape: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const wanted = useRef(shape);
  const redraw = useRef<() => void>(() => {});

  useEffect(() => {
    wanted.current = shape;
    redraw.current();
  }, [shape]);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const pos = Array.from({ length: N }, () => [(Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4]);
    const ease = Array.from({ length: N }, () => 0.035 + Math.random() * 0.075);
    let w = 0;
    let h = 0;
    let frame = 0;
    let t = 0;
    let last = 0;
    let yaw = 0.6;
    let spin = 0.0022;
    let tilt = 0.42;
    let drag: { x: number; y: number } | null = null;
    let mouse: { x: number; y: number } | null = null;

    const draw = (snap: boolean) => {
      ctx.clearRect(0, 0, w, h);
      const scale = Math.min(w / 3, h / 2.35);
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cx = Math.cos(tilt), sx = Math.sin(tilt);
      const make = shapes[wanted.current];
      for (let i = 0; i < N; i++) {
        const goal = make(i, t);
        const p = pos[i];
        for (let k = 0; k < 3; k++) p[k] += (goal[k] - p[k]) * (snap ? 1 : ease[i]);
        const x = p[0] * cy - p[2] * sy;
        const z0 = p[0] * sy + p[2] * cy;
        const y = p[1] * cx - z0 * sx;
        const z = p[1] * sx + z0 * cx;
        const f = 3.4 / (3.4 + z);
        let px = w / 2 + x * scale * f;
        let py = h / 2 + y * scale * f;
        if (mouse) {
          const dx = px - mouse.x, dy = py - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < 90 && d > 0) {
            const push = ((90 - d) / 90) ** 2 * 34;
            px += (dx / d) * push;
            py += (dy / d) * push;
          }
        }
        const near = Math.min(1, Math.max(0, (1.3 - z) / 2.4));
        // a few points carry the signal and light up in passing
        const hot = i % 23 === 0 && Math.sin(t * 2.2 + i) > 0.55;
        ctx.globalAlpha = 0.22 + near * 0.78;
        ctx.fillStyle = hot ? "#00b39f" : near > 0.55 ? "#3047ff" : "#7684d8";
        const size = (hot ? 3.4 : 1.2 + near * 1.7) * f;
        ctx.fillRect(px - size / 2, py - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      t += dt;
      if (!drag) {
        yaw += spin;
        spin += (0.0022 - spin) * 0.03;
      }
      draw(false);
      frame = requestAnimationFrame(tick);
    };

    const size = () => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = w * dpr;
      el.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(still);
    };

    const at = (e: PointerEvent) => ({ x: e.offsetX, y: e.offsetY });
    const down = (e: PointerEvent) => {
      drag = at(e);
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      const now = at(e);
      if (e.pointerType === "mouse") mouse = now;
      if (drag) {
        spin = (now.x - drag.x) * 0.006;
        yaw += spin;
        tilt = Math.min(1.1, Math.max(-0.5, tilt + (now.y - drag.y) * 0.004));
        drag = now;
        if (still) draw(true);
      }
    };
    const up = () => (drag = null);
    const leave = () => (mouse = null);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("pointerleave", leave);

    const resize = new ResizeObserver(size);
    resize.observe(el);
    size();
    redraw.current = () => still && draw(true);
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (e.isIntersecting && !still) frame = requestAnimationFrame(tick);
    });
    seen.observe(el);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={canvas} aria-hidden="true" />;
}
