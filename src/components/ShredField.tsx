"use client";

import { useEffect, useRef } from "react";

/**
 * Each column is a set of shreds. Pieces fly in from the right in random order;
 * once half of a set has landed, the rest are rebuilt in place. The set then
 * drifts left and leaves. Every frame is a pure function of time.
 */
const CELL = 13;
const GAP = 5;
const STEP = CELL + GAP;
const SPEED = 22; // px per second

const hash = (a: number, b: number) => {
  const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return n - Math.floor(n);
};
const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const outQuart = (v: number) => 1 - Math.pow(1 - v, 4);

export function ShredField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scheme = window.matchMedia("(prefers-color-scheme: light)");
    let w = 0, h = 0, raf = 0, visible = true;
    let ink = "", accent = "";

    const readColors = () => {
      const s = getComputedStyle(canvas);
      ink = s.getPropertyValue("--ink").trim();
      accent = s.getPropertyValue("--accent").trim();
    };

    const draw = (seconds: number) => {
      ctx.clearRect(0, 0, w, h);
      const rows = Math.max(4, Math.floor((h + GAP) / STEP));
      const top = (h - (rows * STEP - GAP)) / 2;
      const scroll = seconds * SPEED;
      const first = Math.floor(scroll / STEP);
      const count = Math.ceil(w / STEP) + 2;
      // sets form across the right-hand part of the field
      const formFrom = w * 0.98;
      const formTo = w * 0.42;

      for (let i = 0; i < count; i++) {
        const id = first + i;
        const x = id * STEP - scroll;
        const progress = clamp((formFrom - x) / (formFrom - formTo));
        // the set is a ragged column: its height varies from set to set
        const trim = Math.floor(hash(id, 99) * 4);
        for (let r = trim; r < rows - Math.floor(hash(id, 41) * 4); r++) {
          const y = top + r * STEP;
          const order = hash(id, r);
          const coding = hash(id, r + 500) > 0.86;
          const lost = order > 0.62; // never arrives; rebuilt once enough have
          const base = coding ? 0.95 : 0.16 + hash(id, r + 900) * 0.5;

          ctx.globalAlpha = 0.09;
          ctx.fillStyle = ink;
          ctx.fillRect(x, y, CELL, CELL);

          if (!lost) {
            const t = outQuart(clamp((progress - order * 0.8) / 0.3));
            if (t <= 0) continue;
            const dx = (1 - t) * (90 + hash(id, r + 7) * 260);
            const dy = (1 - t) * (hash(id, r + 13) - 0.5) * 70;
            ctx.globalAlpha = base * clamp(t * 1.6);
            ctx.fillStyle = coding ? accent : ink;
            ctx.fillRect(x + dx, y + dy, CELL, CELL);
          } else {
            const t = outQuart(clamp((progress - 0.72 - (r / rows) * 0.16) / 0.12));
            if (t <= 0) continue;
            const size = CELL * (0.35 + 0.65 * t);
            const off = (CELL - size) / 2;
            ctx.globalAlpha = t;
            ctx.strokeStyle = accent;
            ctx.lineWidth = 1.25;
            ctx.strokeRect(x + off + 0.75, y + off + 0.75, size - 1.5, size - 1.5);
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    let last = 0;
    const frame = (now: number) => {
      // 30 fps is plenty for a slow drift and halves the main-thread cost
      if (now - last >= 32) {
        last = now;
        draw(now / 1000 + 40);
      }
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      if (still.matches) draw(40);
      else if (visible) raf = requestAnimationFrame(frame);
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      readColors();
      start();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else cancelAnimationFrame(raf);
    });
    io.observe(canvas);
    still.addEventListener("change", start);
    scheme.addEventListener("change", resize);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      still.removeEventListener("change", start);
      scheme.removeEventListener("change", resize);
    };
  }, []);

  return <canvas ref={ref} className="field" aria-hidden="true" />;
}
