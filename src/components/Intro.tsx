"use client";

import { Fragment, useState } from "react";
import { ArrowDown, GithubLogo, LinkedinLogo } from "@phosphor-icons/react";
import { areaTabs, areas, hero, links, ui } from "@/content";
import { KineticName } from "@/components/KineticName";
import { Morph } from "@/components/Morph";

const ext = { target: "_blank", rel: "noreferrer" } as const;
const joins = ["I build ", ", ", ", ", ", and "];

export function Intro() {
  const [active, setActive] = useState(1);
  const [held, setHeld] = useState(false);

  return (
    <section id="top" className="hero" data-held={held || undefined}>
      <div className="backdrop"><Morph shape={active} /></div>
      <div className="wrap hero-copy">
        <p className="hero-role">{hero.role}</p>
        <KineticName name={hero.name} />
        <p className="sentence">
          {areas.map((area, i) => (
            <Fragment key={area}>{joins[i]}<span className="area" data-on={active === i || undefined}>{area}</span></Fragment>
          ))}.
        </p>
        <div className="actions">
          <a className="button" href="#products">{ui.seeProducts}<ArrowDown size={16} aria-hidden="true" /></a>
          <a className="button ghost" href={links.email}>{ui.email}</a>
          <a className="button ghost" href={links.github} {...ext}><GithubLogo size={16} weight="fill" aria-hidden="true" />{ui.github}</a>
          <a className="button ghost" href={links.linkedin} {...ext}><LinkedinLogo size={16} weight="fill" aria-hidden="true" />{ui.linkedin}</a>
        </div>
      </div>
      <div className="wrap shapes" role="group" aria-label={ui.shapes} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}>
        {areaTabs.map((tab, i) => (
          <button key={tab} type="button" aria-pressed={active === i} onClick={() => setActive(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}>
            <span className="track">{active === i && <i onAnimationEnd={() => setActive((i + 1) % areas.length)} />}</span>
            {tab}
          </button>
        ))}
      </div>
    </section>
  );
}
