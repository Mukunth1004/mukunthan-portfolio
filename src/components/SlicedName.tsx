"use client";

import { useEffect, useRef } from "react";

const SLICES = 16;
/* A fixed scatter, so server and browser draw the same strips. */
const noise = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/*
 * The name arrives the way a block does: as strips with different latencies
 * that lock into place. Under the pointer the strips shear and settle again.
 */
export function SlicedName({ lines, label }: { lines: { text: string; className: string }[]; label: string }) {
  const root = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;
    const strips = Array.from(el.querySelectorAll<HTMLElement>(".strip-text"));
    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = el.getBoundingClientRect();
        const pull = ((e.clientX - box.left) / box.width - 0.5) * 2;
        const centres = strips.map((s) => {
          const strip = s.closest<HTMLElement>(".strip")!;
          const line = strip.parentElement!.getBoundingClientRect();
          return line.top + (line.height * (Number(strip.dataset.i) + 0.5)) / SLICES;
        });
        strips.forEach((s, i) => {
          const near = Math.max(0, 1 - Math.abs(e.clientY - centres[i]) / 46);
          const side = i % 2 ? 1 : -1;
          s.style.transform = `translateX(${(near * near * (side * 13 + pull * 17)).toFixed(1)}px)`;
        });
      });
    };
    const rest = () => {
      cancelAnimationFrame(frame);
      strips.forEach((s) => (s.style.transform = ""));
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", rest);
    return () => {
      rest();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", rest);
    };
  }, []);

  return (
    <h1 ref={root} className="name" aria-label={label}>
      {lines.map((line, l) => (
        <span key={line.text} className={`name-fit ${line.className}`} aria-hidden="true">
          <span className="name-line">
            <span className="name-ghost">{line.text}</span>
            {Array.from({ length: SLICES }, (_, i) => {
              const seed = l * 40 + i;
              const style = {
                "--top": `${(i / SLICES) * 100}%`,
                "--bottom": `${100 - ((i + 1) / SLICES) * 100}%`,
                "--from": `${((noise(seed) - 0.5) * 12).toFixed(2)}rem`,
                "--delay": `${Math.round(noise(seed + 7) * 360 + l * 110)}ms`,
              } as React.CSSProperties;
              return (
                <span key={i} data-i={i} className="strip" style={style}>
                  <span className="strip-in"><span className="strip-text">{line.text}</span></span>
                </span>
              );
            })}
          </span>
        </span>
      ))}
    </h1>
  );
}
