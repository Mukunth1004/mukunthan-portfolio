"use client";

import { useEffect, useState } from "react";
import { hero, ui } from "@/content";

const links = [
  ["work", ui.nav.work],
  ["products", ui.nav.products],
  ["open-source", ui.nav.openSource],
  ["projects", ui.nav.projects],
  ["contact", ui.nav.contact],
] as const;

export function Header() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const mark = document.getElementById("hero-end");
    if (!mark) return;
    const io = new IntersectionObserver(([e]) => setSolid(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(mark);
    return () => io.disconnect();
  }, []);
  return (
    <header className="header" data-solid={solid || undefined}>
      <a href="#top" className="header-name">{hero.name}</a>
      <nav aria-label="Sections">
        {links.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>
    </header>
  );
}
