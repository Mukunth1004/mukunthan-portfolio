import { ArrowUpRight, Database, GithubLogo, LinkedinLogo, Plugs, TerminalWindow } from "@phosphor-icons/react/dist/ssr";
import {
  siDocker, siFastapi, siGithubactions, siGitlab, siKubernetes, siLinux, siNextdotjs, siNginx, siNodedotjs,
  siPostgresql, siPython, siReact, siRedis, siRust, siSolana, siStripe, siTypescript,
} from "simple-icons";
import { about, benchmark, experience, hero, links, openSource, products, projects, stack, ui } from "@/content";
import { Code } from "@/components/Code";
import { CopyAddress } from "@/components/CopyAddress";
import { Header } from "@/components/Header";
import { ShredField } from "@/components/ShredField";
import { SlicedName } from "@/components/SlicedName";

const address = links.email.replace("mailto:", "");
const host = (url: string) => url.replace(/^https:\/\//, "");
const ext = { target: "_blank", rel: "noreferrer" } as const;

const marks: Record<string, { path: string }> = {
  Rust: siRust, TypeScript: siTypescript, Python: siPython, Kubernetes: siKubernetes, Docker: siDocker, Linux: siLinux,
  "GitLab CI": siGitlab, "GitHub Actions": siGithubactions, Nginx: siNginx, PostgreSQL: siPostgresql, Redis: siRedis,
  Solana: siSolana, Stripe: siStripe, "Node.js": siNodedotjs, FastAPI: siFastapi, "Next.js": siNextdotjs, React: siReact,
};
const glyphs: Record<string, typeof Database> = { SQL: Database, pgvector: Database, gRPC: Plugs, WebSockets: Plugs };

function Hero() {
  const [first, ...rest] = hero.name.toUpperCase().split(" ");
  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <SlicedName label={hero.name} lines={[{ text: first, className: "wide" }, { text: rest.join(" "), className: "tall" }]} />
          <p className="hero-role">{hero.role}</p>
          <p className="hero-tagline">{hero.tagline}</p>
          <div className="actions">
            <a className="button" href="#products">{ui.seeProducts}</a>
            <a className="button ghost" href={links.email}>{ui.email}</a>
            <a className="button ghost" href={links.github} {...ext}><GithubLogo size={16} weight="fill" aria-hidden="true" />{ui.github}</a>
            <a className="button ghost" href={links.linkedin} {...ext}><LinkedinLogo size={16} weight="fill" aria-hidden="true" />{ui.linkedin}</a>
          </div>
        </div>
        <ShredField />
      </div>
      <dl className="wrap facts" aria-label={ui.facts}>
        {hero.proof.map((p) => (
          <div key={p.value}>
            <dt>{p.value}</dt>
            <dd>{p.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Head({ id, title, note }: { id: string; title: string; note?: string }) {
  return (
    <div className="head">
      <h2 id={id}>{title}</h2>
      {note && <p>{note}</p>}
    </div>
  );
}

function Stage({ p }: { p: (typeof products)[number] }) {
  if (!p.shot) {
    return (
      <div className="stage verbs" aria-hidden="true">
        {ui.verbs.map((v) => <span key={v}>{v}</span>)}
      </div>
    );
  }
  return (
    <div className="stage" aria-hidden="true">
      <div className="shot">
        <img src={`/work/${p.shot.slug}-long.jpg`} alt="" width={1800} height={p.shot.height} loading="lazy" decoding="async" />
      </div>
      {p.id === "pre" && <img className="phone" src="/work/preconfs-mob.jpg" alt="" width={780} height={1688} loading="lazy" decoding="async" />}
    </div>
  );
}

function Products() {
  return (
    <section id="products" className="wrap section" aria-labelledby="products-title">
      <Head id="products-title" title={ui.products} note={ui.productsNote} />
      <ul className="products">
        {products.map((p) => (
          <li key={p.id} className={`product ${p.id}`}>
            <Stage p={p} />
            <div className="product-body">
              <h3><a href={p.url} {...ext}>{p.name}</a></h3>
              <span className="product-host">{host(p.url)}<ArrowUpRight size={14} aria-hidden="true" /></span>
              <p className="product-what">{p.what}</p>
              <p className="product-mine"><span>{ui.myPart}</span>{p.mine}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="wrap section split" aria-labelledby="experience-title">
      <div>
        <Head id="experience-title" title={ui.experience} />
        {about.map((text) => <p key={text} className="about">{text}</p>)}
      </div>
      <ol className="roles">
        {experience.map((job) => (
          <li key={job.company}>
            <h3>{job.company}</h3>
            <p className="role">{job.role}</p>
            <p className="period">{job.period}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="wrap section" aria-labelledby="projects-title">
      <Head id="projects-title" title={ui.projects} note={ui.projectsNote} />
      <ul className="projects">
        {projects.map((p) => (
          <li key={p.name} className="project">
            <div className="project-info">
              <h3>{p.name}</h3>
              <p>{p.summary}</p>
              <ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
              <a className="link" href={p.repo} {...ext}><GithubLogo size={16} weight="fill" aria-hidden="true" />{ui.repository}</a>
            </div>
            <figure className="source">
              <figcaption>
                <span>{p.file}</span>
                <a href={`${p.repo}/blob/main/${p.file}#L${p.key[0]}`} {...ext}>{ui.viewFile}<ArrowUpRight size={13} aria-hidden="true" /></a>
              </figcaption>
              <Code blocks={p.code} marked={p.key} />
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

function PrHead({ pr }: { pr: (typeof openSource)[number] }) {
  return (
    <>
      <p className="pr-meta">
        <GithubLogo size={16} weight="fill" aria-hidden="true" />
        <a href={`https://github.com/${pr.repo}`} {...ext}>{pr.repo}</a>
        <span>#{pr.number}</span>
        <span>{pr.lang}</span>
        <strong>{pr.status}</strong>
      </p>
      <h3>{pr.project}</h3>
      <p className="pr-title">{pr.title}</p>
    </>
  );
}

function OpenSource() {
  const [arrow, mypy] = openSource;
  return (
    <section id="open-source" className="wrap section" aria-labelledby="oss-title">
      <Head id="oss-title" title={ui.openSource} />
      <div className="prs">
        <article className="pr">
          <PrHead pr={arrow} />
          <div className="bench" style={{ "--ratio": benchmark.ratio } as React.CSSProperties}>
            <span>{ui.before}</span><i /><b>{benchmark.before}</b>
            <span>{ui.after}</span><i /><b>{benchmark.after}</b>
          </div>
          <p className="impact">{arrow.impact}.</p>
          <a className="link" href={arrow.url} {...ext}>{ui.viewPullRequest}<ArrowUpRight size={14} aria-hidden="true" /></a>
        </article>
        <article className="pr">
          <PrHead pr={mypy} />
          <p className="impact">{mypy.impact}.</p>
          <a className="link" href={mypy.url} {...ext}>{ui.viewPullRequest}<ArrowUpRight size={14} aria-hidden="true" /></a>
        </article>
      </div>
    </section>
  );
}

function Stack() {
  return (
    <section id="stack" className="wrap section" aria-labelledby="stack-title">
      <Head id="stack-title" title={ui.stack} />
      <dl className="stack">
        {Object.entries(stack).map(([group, items]) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>
              {items.map((item) => {
                const mark = marks[item];
                const Glyph = glyphs[item] ?? TerminalWindow;
                return (
                  <span key={item}>
                    {mark ? <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d={mark.path} /></svg> : <Glyph size={15} aria-hidden="true" />}
                    {item}
                  </span>
                );
              })}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function Page() {
  return (
    <>
      <a className="skip" href="#main">{ui.skipToContent}</a>
      <Header />
      <main id="main">
        <Hero />
        <Products />
        <Experience />
        <Projects />
        <OpenSource />
        <Stack />
      </main>
      <footer id="contact" className="contact">
        <div className="wrap">
          <h2>{ui.contact}</h2>
          <a className="mail" href={links.email}>{address}</a>
          <div className="actions">
            <CopyAddress address={address} />
            <a className="button ghost" href={links.github} {...ext}><GithubLogo size={16} weight="fill" aria-hidden="true" />{ui.github}</a>
            <a className="button ghost" href={links.linkedin} {...ext}><LinkedinLogo size={16} weight="fill" aria-hidden="true" />{ui.linkedin}</a>
          </div>
          <p className="sign">{hero.name}, {hero.role}</p>
        </div>
      </footer>
    </>
  );
}
