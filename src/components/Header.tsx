"use client";

import { useEffect, useState } from "react";
import { hero, links, ui } from "@/content";

const sections = ["about", "work", "products", "open-source", "stack", "projects", "contact"] as const;
const labels = [ui.nav.about, ui.nav.work, ui.nav.products, ui.nav.openSource, ui.nav.stack, ui.nav.projects, ui.nav.contact];

export function Header() {
  const [active, setActive] = useState("");

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      let current = "";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = "contact";
      setActive(current);
    };
    const queue = () => (frame ||= requestAnimationFrame(read));
    read();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    /* Sections off screen stop animating. */
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) (e.target as HTMLElement).toggleAttribute("data-idle", !e.isIntersecting);
    });
    document.querySelectorAll("[data-live]").forEach((el) => io.observe(el));
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  useEffect(() => {
    const nav = document.querySelector<HTMLElement>(".header nav");
    const link = nav?.querySelector<HTMLElement>("[aria-current]");
    if (nav && link && nav.scrollWidth > nav.clientWidth) {
      nav.scrollTo({ left: link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2, behavior: "smooth" });
    }
  }, [active]);

  return (
    <header className="header">
      <div className="wrap header-in">
        <a href="#top" className="header-name">{hero.name}</a>
        <nav aria-label="Sections">
          {sections.map((id, i) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>{labels[i]}</a>
          ))}
        </nav>
        <a className="header-mail" href={links.email}>{ui.email}</a>
      </div>
      <span className="progress" aria-hidden="true" />
    </header>
  );
}
