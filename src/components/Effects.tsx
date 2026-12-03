"use client";

import { useEffect } from "react";

/*
 * Page motion in one place: sections arrive once as they are reached, figures
 * count up, and product cards lean towards the pointer.
 */
export function Effects() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const count = (el: HTMLElement) => {
      const full = el.dataset.count!;
      const found = full.match(/[\d,]+/);
      if (!found) return;
      const end = Number(found[0].replace(/,/g, ""));
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / 1300);
        const value = Math.round(end * (1 - Math.pow(1 - p, 4))).toLocaleString("en-US");
        el.textContent = p < 1 ? full.replace(found[0], value) : full;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          seen.unobserve(el);
          el.removeAttribute("data-wait");
          if (el.dataset.count) count(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll<HTMLElement>("[data-reveal], [data-count]").forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.setAttribute("data-wait", "");
      seen.observe(el);
    });

    const lean = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const card = e.currentTarget as HTMLElement;
      const box = card.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width;
      const y = (e.clientY - box.top) / box.height;
      card.style.setProperty("--mx", `${x * 100}%`);
      card.style.setProperty("--my", `${y * 100}%`);
      card.style.setProperty("--rx", `${(0.5 - y) * 4}deg`);
      card.style.setProperty("--ry", `${(x - 0.5) * 5}deg`);
    };
    const settle = (e: PointerEvent) => {
      const card = e.currentTarget as HTMLElement;
      card.style.removeProperty("--rx");
      card.style.removeProperty("--ry");
    };
    const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-lean]"));
    cards.forEach((c) => {
      c.addEventListener("pointermove", lean);
      c.addEventListener("pointerleave", settle);
    });

    return () => {
      seen.disconnect();
      cards.forEach((c) => {
        c.removeEventListener("pointermove", lean);
        c.removeEventListener("pointerleave", settle);
      });
    };
  }, []);
  return null;
}
