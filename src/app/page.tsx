import { ArrowUpRight, EnvelopeSimple, GithubLogo, LinkedinLogo } from "@phosphor-icons/react/dist/ssr";
import { about, benchmarks, experience, gatewayFigure, hero, links, openSource, products, projects, stack, ui } from "@/content";
import { CopyAddress } from "@/components/CopyAddress";
import { Header } from "@/components/Header";

const address = links.email.replace("mailto:", "");
const host = (url: string) => url.replace(/^https:\/\//, "");
const ext = { target: "_blank", rel: "noreferrer" } as const;
const vars = (v: Record<string, string | number>) => v as React.CSSProperties;

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="section wrap" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      <div className="section-body">{children}</div>
    </section>
  );
}

function Rise({ step, children }: { step: number; children: React.ReactNode }) {
  return (
    <span className="mask">
      <span className="rise" style={vars({ "--step": step })}>{children}</span>
    </span>
  );
}

function Hero() {
  return (
    <section className="hero wrap" id="top">
      <h1><Rise step={0}>{hero.name}</Rise></h1>
      <p className="hero-role"><Rise step={1}>{hero.role}</Rise></p>
      <p className="hero-tagline enter" style={vars({ "--step": 2 })}>{hero.tagline}</p>
      <div className="actions enter" style={vars({ "--step": 3 })}>
        <a className="button" href={links.email}><EnvelopeSimple size={18} aria-hidden="true" />{ui.email}</a>
        <a className="link" href={links.github} {...ext}><GithubLogo size={18} aria-hidden="true" />{ui.github}</a>
        <a className="link" href={links.linkedin} {...ext}><LinkedinLogo size={18} aria-hidden="true" />{ui.linkedin}</a>
      </div>
      <ul className="proof">
        {hero.proof.map((p, i) => (
          <li key={p.value} className="enter" style={vars({ "--step": 4 + i })}>
            <strong>{p.value}</strong>
            <span>{p.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* Five customer streams leave one gateway; one is closed and reopened while the rest carry on. */
function Gateway() {
  return (
    <figure className="gateway">
      <div className="gateway-plot" aria-hidden="true">
        <span className="gateway-source">{gatewayFigure.source}</span>
        <div className="gateway-lanes">
          {[2.6, 3.4, 2.9, 3.8, 3.1].map((speed, i) => (
            <div key={speed} className={i === 2 ? "lane lane-closing" : "lane"} style={vars({ "--speed": `${speed}s` })}>
              <span className="lane-flow" />
              {i === 2 && <span className="lane-cut" />}
            </div>
          ))}
        </div>
      </div>
      <figcaption>{gatewayFigure.caption}</figcaption>
    </figure>
  );
}

function Work() {
  return (
    <Section id="work" title={ui.headings.work}>
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.company} className="job">
            <header>
              <h3>{job.company}</h3>
              <p className="job-period">{job.period}</p>
              <p className="job-role">{job.role}</p>
            </header>
            <ul className="points">
              {job.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
            {job.company === gatewayFigure.company && <Gateway />}
            <p className="job-stack">{job.stack.join(", ")}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Products() {
  return (
    <Section id="products" title={ui.headings.products}>
      <ul className="rows products">
        {products.map((p) => (
          <li key={p.name} className="row">
            <a href={p.url} {...ext}>
              <span className="product-id">
                <h3><span className="draw">{p.name}</span></h3>
                <span className="product-host">{host(p.url)}</span>
              </span>
              <span className="product-text">
                <span className="product-what">{p.what}</span>
                <span className="product-mine">{ui.myPart}: {p.mine}</span>
              </span>
              <ArrowUpRight className="nudge" size={22} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Benchmark({ repo }: { repo: string }) {
  const b = benchmarks[repo];
  if (!b) return null;
  return (
    <dl className="bench" style={vars({ "--ratio": b.ratio })}>
      {[["before", b.before], ["after", b.after]].map(([key, side]) => {
        const s = side as typeof b.before;
        return (
          <div key={key as string} className={`bench-run bench-${key}`}>
            <dt>{s.label}</dt>
            <dd className="bench-track" aria-hidden="true"><span /></dd>
            <dd className="bench-value">{s.value}</dd>
          </div>
        );
      })}
    </dl>
  );
}

function OpenSource() {
  return (
    <Section id="open-source" title={ui.headings.openSource}>
      <ul className="rows">
        {openSource.map((pr) => (
          <li key={pr.url} className="row pr">
            <div className="pr-head">
              <a className="icon-link" href={pr.url} {...ext} aria-label={`${pr.repo} #${pr.number} ${ui.onGitHub}`}>
                <GithubLogo size={22} aria-hidden="true" />
              </a>
              <p className="pr-repo">{pr.repo} <span>#{pr.number}</span></p>
              <p className="pr-meta"><span className="pr-status">{pr.status}</span><span>{pr.lang}</span></p>
            </div>
            <h3>{pr.title}</h3>
            <p className="pr-impact">{pr.impact}</p>
            <Benchmark repo={pr.repo} />
            <a className="link go" href={pr.url} {...ext}>{ui.viewPullRequest}<ArrowUpRight className="nudge" size={18} aria-hidden="true" /></a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" title={ui.headings.projects}>
      <ul className="rows">
        {projects.map((p) => (
          <li key={p.name} className="row project">
            <div>
              <h3>{p.name}</h3>
              <p className="project-summary">{p.summary}</p>
              <p className="project-stack">{p.stack.join(", ")}</p>
            </div>
            <a className="icon-link" href={p.repo} {...ext} aria-label={`${p.name} ${ui.onGitHub}`}>
              <GithubLogo size={22} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export default function Page() {
  return (
    <>
      <a className="skip" href="#main">{ui.skipToContent}</a>
      <Header />
      <main id="main">
        <Hero />
        <Section id="about" title={ui.headings.about}>
          <div className="about">{about.map((p) => <p key={p}>{p}</p>)}</div>
        </Section>
        <Work />
        <Products />
        <OpenSource />
        <Section id="stack" title={ui.headings.stack}>
          <div className="stack">
            {Object.entries(stack).map(([group, items]) => (
              <div key={group}>
                <h3>{group}</h3>
                <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </Section>
        <Projects />
      </main>
      <footer id="contact" className="contact wrap">
        <h2>{ui.headings.contact}</h2>
        <a className="contact-mail" href={links.email}><span className="draw">{address}</span></a>
        <div className="actions">
          <CopyAddress address={address} />
          <a className="link" href={links.github} {...ext}><GithubLogo size={18} aria-hidden="true" />{ui.github}</a>
          <a className="link" href={links.linkedin} {...ext}><LinkedinLogo size={18} aria-hidden="true" />{ui.linkedin}</a>
        </div>
        <p className="contact-sign">{hero.name}, {hero.role}</p>
      </footer>
    </>
  );
}
