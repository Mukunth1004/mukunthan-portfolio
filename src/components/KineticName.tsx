"use client";

import { useRef } from "react";

/* Letters arrive unevenly, then lift towards the pointer as it passes. */
export function KineticName({ name }: { name: string }) {
  const root = useRef<HTMLHeadingElement>(null);
  const [first, ...rest] = name.split(" ");

  const reach = (e: React.PointerEvent) => {
    root.current?.querySelectorAll<HTMLElement>(".glyph > span").forEach((el) => {
      const box = el.parentElement!.getBoundingClientRect();
      const d = Math.hypot(e.clientX - (box.left + box.width / 2), e.clientY - (box.top + box.height / 2));
      el.style.setProperty("--near", Math.max(0, 1 - d / 120).toFixed(3));
    });
  };
  const rest_ = () => root.current?.querySelectorAll<HTMLElement>(".glyph > span").forEach((el) => el.style.removeProperty("--near"));

  return (
    <h1 ref={root} className="name" aria-label={name} onPointerMove={reach} onPointerLeave={rest_}>
      {[first, rest.join(" ")].map((line, l) => (
        <span key={line} className="name-line" aria-hidden="true">
          {Array.from(line).map((char, i) => (
            <span key={i} className="glyph" style={{ "--delay": `${Math.round(l * 140 + 34 * i - 1.1 * i * i)}ms` } as React.CSSProperties}>
              <span>{char}</span>
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
