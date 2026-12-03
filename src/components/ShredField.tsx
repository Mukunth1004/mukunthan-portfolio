"use client";

import { useEffect, useRef } from "react";

const ROWS = 16;
const COLS = 14;
const TRAVEL = 1100;

/*
 * Shreds arriving: packets cross their lane and land in a block in whatever
 * order they show up. A full block clears and the next one starts.
 */
export function ShredField() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let frame = 0;
    let visible = true;
    let last = 0;
    let next = 0;
    let clearing = 0;
    let pointer = -1;
    let free: number[] = [];
    let landed = new Map<number, number>();
    let flying: { cell: number; t: number }[] = [];

    const reset = (now: number, filled: number) => {
      free = Array.from({ length: ROWS * COLS }, (_, i) => i).sort(() => Math.random() - 0.5);
      landed = new Map(free.splice(0, Math.round(ROWS * COLS * filled)).map((c) => [c, now - 5000]));
      flying = [];
      clearing = 0;
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      const pitchY = h / ROWS;
      const pitchX = Math.min(pitchY * 1.35, (w * 0.62) / COLS);
      const left = w - pitchX * COLS;
      const cellW = pitchX - 3;
      const cellH = Math.max(2, pitchY - 4);
      const alpha = clearing ? Math.max(0, 1 - Math.max(0, now - clearing - 700) / 600) : 1;

      for (let r = 0; r < ROWS; r++) {
        const y = r * pitchY + pitchY / 2;
        ctx.fillStyle = r === pointer ? "rgba(255,90,45,0.45)" : "rgba(148,163,184,0.12)";
        ctx.fillRect(0, y, left - 8, 1);
        for (let c = 0; c < COLS; c++) {
          const at = landed.get(r * COLS + c);
          const x = left + c * pitchX;
          const top = r * pitchY + 2;
          ctx.fillStyle = "rgba(148,163,184,0.07)";
          ctx.fillRect(x, top, cellW, cellH);
          if (at === undefined) continue;
          const fresh = Math.max(0, 1 - (now - at) / 900);
          ctx.globalAlpha = alpha;
          ctx.fillStyle = clearing ? "#56667a" : "#34404e";
          ctx.fillRect(x, top, cellW, cellH);
          ctx.globalAlpha = alpha * fresh;
          ctx.fillStyle = "#ff5a2d";
          ctx.fillRect(x, top, cellW, cellH);
          ctx.globalAlpha = 1;
        }
      }
      for (const p of flying) {
        const r = Math.floor(p.cell / COLS);
        const end = left + (p.cell % COLS) * pitchX;
        const x = end * (1 - Math.pow(1 - p.t, 2.2));
        const tail = Math.min(x, 46 * (1 - p.t) + 8);
        const y = r * pitchY + pitchY / 2 - 1;
        const g = ctx.createLinearGradient(x - tail, 0, x + 8, 0);
        g.addColorStop(0, "rgba(255,90,45,0)");
        g.addColorStop(1, "rgba(255,90,45,0.95)");
        ctx.fillStyle = g;
        ctx.fillRect(x - tail, y, tail + 8, 2);
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(64, now - (last || now));
      last = now;
      if (!clearing && free.length && now > next) {
        flying.push({ cell: free.pop()!, t: 0 });
        next = now + 60 + Math.random() * 110;
      }
      flying = flying.filter((p) => {
        p.t += (dt / TRAVEL) * (Math.floor(p.cell / COLS) === pointer ? 2.4 : 1);
        if (p.t < 1) return true;
        landed.set(p.cell, now);
        return false;
      });
      if (!clearing && !free.length && !flying.length) clearing = now;
      if (clearing && now - clearing > 1400) reset(now, 0);
      draw(now);
      if (visible) frame = requestAnimationFrame(tick);
    };

    const size = () => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = w * dpr;
      el.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };

    reset(performance.now(), still ? 0.7 : 0.4);
    const resize = new ResizeObserver(size);
    resize.observe(el);
    size();
    if (still) return () => resize.disconnect();

    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      visible = e.isIntersecting;
      last = 0;
      if (visible) frame = requestAnimationFrame(tick);
    });
    seen.observe(el);
    const move = (e: PointerEvent) => (pointer = Math.floor((e.offsetY / h) * ROWS));
    const leave = () => (pointer = -1);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={canvas} className="field" aria-hidden="true" />;
}
