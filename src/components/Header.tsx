"use client";

import { useEffect, useRef, useState } from "react";
import { hero, ui } from "@/content";

const sections = [
  ["about", ui.nav.about],
  ["work", ui.nav.work],
  ["products", ui.nav.products],
  ["open-source", ui.nav.openSource],
  ["projects", ui.nav.projects],
  ["contact", ui.nav.contact],
] as const;

export function Header() {
  const [active, setActive] = useState("");
  const nav = useRef<HTMLElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current = "";
      for (const [id] of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(atEnd ? "contact" : current);
    };
    const queue = () => (frame ||= requestAnimationFrame(read));
    read();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  /* One underline that slides to the section being read. */
  useEffect(() => {
    const place = () => {
      const list = nav.current;
      const mark = bar.current;
      if (!list || !mark) return;
      const link = list.querySelector<HTMLAnchorElement>(`a[href="#${active}"]`);
      mark.style.opacity = link ? "1" : "0";
      if (!link) return;
      mark.style.transform = `translateX(${link.offsetLeft}px) scaleX(${link.offsetWidth / 100})`;
      if (list.scrollWidth > list.clientWidth) {
        list.scrollTo({ left: link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2, behavior: "smooth" });
      }
    };
    place();
    document.fonts?.ready.then(place);
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  return (
    <header className="header">
      <div className="wrap header-in">
        <a href="#top" className="header-name" data-hidden={active ? undefined : ""}>{hero.name}</a>
        <nav aria-label="Sections" ref={nav}>
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>{label}</a>
          ))}
          <span className="header-bar" ref={bar} aria-hidden="true" />
        </nav>
      </div>
    </header>
  );
}
