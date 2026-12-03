"use client";

import { useEffect, useRef } from "react";

const N = 2400;
const TAU = Math.PI * 2;
type P = [number, number, number];

/* One shape for each area in the hero sentence. Some of them keep moving. */
const shapes: ((i: number, t: number) => P)[] = [
  // backend systems: stacked service layers
  (i) => {
    const layer = i % 5;
    const k = Math.floor(i / 5);
    return [((k % 24) / 23 - 0.5) * 1.9, (layer - 2) * 0.36, (Math.floor(k / 24) / 19 - 0.5) * 1.3];
  },
  // Solana infrastructure: a network of nodes with an orbit
  (i, t) => {
    if (i % 6 === 0) {
      const a = (i / N) * TAU + t * 0.5;
      return [Math.cos(a) * 1.28, Math.sin(a) * 0.34, Math.sin(a) * 1.2];
    }
    const y = 1 - (2 * (i + 0.5)) / N;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.399963 + t * 0.22;
    return [Math.cos(a) * r * 0.88, y * 0.88, Math.sin(a) * r * 0.88];
  },
  // real-time data pipelines: braided streams that flow
  (i, t) => {
    const strand = i % 8;
    const u = (((Math.floor(i / 8) / (N / 8) + t * 0.07) % 1) - 0.5) * 2;
    const a = (strand / 8) * TAU + u * 3.4;
    const r = 0.16 + 0.4 * u * u;
    return [u * 1.9, Math.sin(a) * r * 1.2, Math.cos(a) * r * 1.2];
  },
  // developer platforms: a surface that responds
  (i, t) => {
    const x = ((i % 48) / 47 - 0.5) * 3;
    const z = (Math.floor(i / 48) / 49 - 0.5) * 2.4;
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
    const area = el.closest("section")!;

    const pos = Array.from({ length: N }, () => [(Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4]);
    const ease = Array.from({ length: N }, () => 0.035 + Math.random() * 0.075);
    let w = 0;
    let h = 0;
    let frame = 0;
    let t = 0;
    let last = 0;
    let yaw = 0.2;
    let spin = 0;
    let tilt = 0.42;
    let drag: { x: number; y: number } | null = null;
    let mouse: { x: number; y: number } | null = null;

    const draw = (snap: boolean) => {
      ctx.clearRect(0, 0, w, h);
      const scale = Math.max(Math.min(w / 2.6, h / 2), Math.min(h / 3.1, 230));
      // a slow sway, so flat shapes are never seen edge-on unless dragged there
      const view = yaw + Math.sin(t * 0.22) * 0.45;
      const cy = Math.cos(view), sy = Math.sin(view), cx = Math.cos(tilt), sx = Math.sin(tilt);
      const make = shapes[wanted.current];
      ctx.globalCompositeOperation = "lighter";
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
          if (d < 140 && d > 0) {
            const push = ((140 - d) / 140) ** 2 * 60;
            px += (dx / d) * push;
            py += (dy / d) * push;
          }
        }
        const near = Math.min(1, Math.max(0, (1.3 - z) / 2.4));
        // a few points carry the signal and light up in passing
        const hot = i % 23 === 0 && Math.sin(t * 2.2 + i) > 0.55;
        ctx.globalAlpha = 0.34 + near * 0.66;
        ctx.fillStyle = hot ? "#d6e6ff" : near > 0.55 ? "#3d84ff" : "#5b6b85";
        const size = (hot ? 4 : 1.4 + near * 2) * f;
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
        spin *= 0.95;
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

    const at = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      return { x: e.clientX - box.left, y: e.clientY - box.top };
    };
    const down = (e: PointerEvent) => {
      if ((e.target as Element).closest("a, button")) return;
      drag = at(e);
      area.setPointerCapture(e.pointerId);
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
    area.addEventListener("pointerdown", down);
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerup", up);
    area.addEventListener("pointercancel", up);
    area.addEventListener("pointerleave", leave);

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
      area.removeEventListener("pointerdown", down);
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerup", up);
      area.removeEventListener("pointercancel", up);
      area.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={canvas} aria-hidden="true" />;
}
