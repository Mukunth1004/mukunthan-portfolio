"use client";

import { useRef, useState } from "react";
import { GithubLogo, LinkedinLogo } from "@phosphor-icons/react";
import { areas, hero, links, ui } from "@/content";
import { KineticName } from "@/components/KineticName";
import { Morph } from "@/components/Morph";

const ext = { target: "_blank", rel: "noreferrer" } as const;

export function Intro() {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const sentence = useRef<HTMLParagraphElement>(null);

  const area = (i: number) => (
    <button type="button" className="area" aria-pressed={active === i} onClick={() => setActive(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}>
      {areas[i]}
      {active === i && <i aria-hidden="true" onAnimationEnd={() => setActive((i + 1) % areas.length)} />}
    </button>
  );

  return (
    <div className="wrap intro" data-held={held || undefined}>
      <div className="intro-copy">
        <p className="hero-role">{hero.role}</p>
        <KineticName name={hero.name} />
        <p ref={sentence} className="sentence" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
          I build {area(0)}, {area(1)}, {area(2)}, and {area(3)}.
        </p>
        <div className="actions">
          <a className="button" href="#products">{ui.seeProducts}</a>
          <a className="button ghost" href={links.email}>{ui.email}</a>
          <a className="button ghost" href={links.github} {...ext}><GithubLogo size={16} weight="fill" aria-hidden="true" />{ui.github}</a>
          <a className="button ghost" href={links.linkedin} {...ext}><LinkedinLogo size={16} weight="fill" aria-hidden="true" />{ui.linkedin}</a>
        </div>
      </div>
      <figure className="scene">
        <Morph shape={active} />
        <figcaption>{ui.rotate}</figcaption>
      </figure>
    </div>
  );
}
