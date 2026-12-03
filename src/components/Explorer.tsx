"use client";

import { useState } from "react";
import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react";
import { projects, ui } from "@/content";
import { Code } from "@/components/Code";

const ext = { target: "_blank", rel: "noreferrer" } as const;

/* The three repositories as one workbench: pick one, read it on the right. */
export function Explorer() {
  const [open, setOpen] = useState(0);

  const keys = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (open + step + projects.length) % projects.length;
    setOpen(next);
    e.currentTarget.querySelectorAll("button")[next].focus();
  };

  return (
    <div className="explorer" data-reveal="">
      <div className="repo-list" role="tablist" aria-label={ui.projects} aria-orientation="vertical" onKeyDown={keys}>
        {projects.map((p, i) => (
          <button key={p.name} type="button" role="tab" id={`tab-${i}`} aria-controls={`panel-${i}`} aria-selected={open === i} tabIndex={open === i ? 0 : -1} onClick={() => setOpen(i)}>
            <span className="repo-name">{p.name}</span>
            <span className="repo-stack">{p.stack.join(" / ")}</span>
          </button>
        ))}
      </div>
      {projects.map((p, i) => (
        <div key={p.name} className="repo" role="tabpanel" id={`panel-${i}`} aria-labelledby={`tab-${i}`} hidden={open !== i}>
          <div className="repo-about">
            <p>{p.summary}</p>
            <a className="button ghost small" href={p.repo} {...ext}><GithubLogo size={15} weight="fill" aria-hidden="true" />{ui.repository}</a>
          </div>
          <figure className="source">
            <figcaption>
              <span>{p.file}</span>
              <a href={`${p.repo}/blob/main/${p.file}#L${p.key[0]}`} {...ext}>{ui.viewFile}<ArrowUpRight size={13} aria-hidden="true" /></a>
            </figcaption>
            <Code blocks={p.code} marked={p.key} />
          </figure>
        </div>
      ))}
    </div>
  );
}
