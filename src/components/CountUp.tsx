"use client";

import { useEffect, useRef, useState } from "react";

/* Counts up to the number inside a value such as "~1,900" or "Up to 50x" the first time it is seen. */
export function CountUp({ value }: { value: string }) {
  const [shown, setShown] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const match = value.match(/[\d,]+/);
    const el = ref.current;
    if (!match || !el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = Number(match[0].replace(/,/g, ""));
    let frame = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      let start = 0;
      const tick = (t: number) => {
        start ||= t;
        const k = Math.min(1, (t - start) / 1600);
        setShown(value.replace(match[0], Math.round(target * (1 - Math.pow(1 - k, 4))).toLocaleString("en-US")));
        if (k < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [value]);

  return (
    <span ref={ref} className="count">
      <span className="count-size">{value}</span>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}
