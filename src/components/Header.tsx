"use client";

import { useEffect, useRef, useState } from "react";
import { GithubLogo, LinkedinLogo } from "@phosphor-icons/react";
import { hero, links, ui } from "@/content";

const sections = [
  ["products", ui.nav.products],
  ["experience", ui.nav.experience],
  ["projects", ui.nav.projects],
  ["open-source", ui.nav.openSource],
  ["stack", ui.nav.stack],
  ["contact", ui.nav.contact],
] as const;

export function Header() {
  const [active, setActive] = useState("");
  const nav = useRef<HTMLElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      let now = "";
      for (const [id] of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= innerHeight * 0.35) now = id;
      }
      setActive(atEnd ? "contact" : now);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(read);
    };
    read();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
    };
  }, []);

  /* one underline that travels between the section links */
  useEffect(() => {
    const place = () => {
      const box = nav.current;
      const line = bar.current;
      if (!box || !line) return;
      const a = box.querySelector<HTMLElement>(`a[href="#${active}"]`);
      line.style.opacity = a ? "1" : "0";
      if (!a) return;
      line.style.transform = `translateX(${a.offsetLeft}px) scaleX(${a.offsetWidth / 100})`;
      if (box.scrollWidth > box.clientWidth) box.scrollTo({ left: a.offsetLeft - (box.clientWidth - a.offsetWidth) / 2, behavior: "smooth" });
    };
    place();
    addEventListener("resize", place);
    return () => removeEventListener("resize", place);
  }, [active]);

  return (
    <header className="header">
      <div className="wrap header-row">
        <a href="#top" className="header-name">{hero.name}</a>
        <nav ref={nav} aria-label="Sections">
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>{label}</a>
          ))}
          <span ref={bar} className="nav-bar" aria-hidden="true" />
        </nav>
        <div className="header-actions">
          <a className="icon-link" href={links.github} target="_blank" rel="noreferrer" aria-label={ui.github}><GithubLogo size={19} weight="fill" aria-hidden="true" /></a>
          <a className="icon-link" href={links.linkedin} target="_blank" rel="noreferrer" aria-label={ui.linkedin}><LinkedinLogo size={19} weight="fill" aria-hidden="true" /></a>
          <a className="button small" href={links.email}>{ui.email}</a>
        </div>
      </div>
    </header>
  );
}
