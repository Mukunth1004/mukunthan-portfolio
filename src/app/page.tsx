import { ArrowUpRight, EnvelopeSimple, GithubLogo, LinkedinLogo } from "@phosphor-icons/react/dist/ssr";
import { about, benchmarks, experience, hero, links, openSource, products, projects, system, ui } from "@/content";
import { CopyAddress } from "@/components/CopyAddress";
import { CountUp } from "@/components/CountUp";
import { Header } from "@/components/Header";
import { HeroMap } from "@/components/viz/HeroMap";
import { css } from "@/components/viz/kit";
import { Migration, MiniBars, Orbit } from "@/components/viz/Metrics";
import { productArt } from "@/components/viz/Products";
import { projectArt } from "@/components/viz/Projects";
import { StackMap } from "@/components/viz/Stack";
import { figures } from "@/components/viz/Work";

const address = links.email.replace("mailto:", "");
const host = (url: string) => url.replace(/^https:\/\//, "");
const ext = { target: "_blank", rel: "noreferrer" } as const;

function Head({ id, title, lead }: { id: string; title: string; lead?: string }) {
  return (
    <div className="head reveal">
      <h2 id={`${id}-title`}>{title}</h2>
      {lead && <p>{lead}</p>}
    </div>
  );
}

function Socials() {
  return (
    <>
      <a className="btn ghost" href={links.github} {...ext}><GithubLogo size={20} aria-hidden="true" />{ui.github}</a>
      <a className="btn ghost" href={links.linkedin} {...ext}><LinkedinLogo size={20} aria-hidden="true" />{ui.linkedin}</a>
    </>
  );
}

function Hero() {
  const [first, ...rest] = hero.name.split(" ");
  return (
    <section id="top" className="hero dark" data-live>
      <div className="wrap hero-in">
        <div className="hero-copy">
          <h1><span className="h1-a">{first}</span> <span className="h1-b">{rest.join(" ")}</span></h1>
          <p className="hero-role">{hero.role}</p>
          <p className="hero-tagline">{hero.tagline}</p>
          <div className="actions">
            <a className="btn solid" href={links.email}><EnvelopeSimple size={20} aria-hidden="true" />{ui.email}</a>
            <Socials />
          </div>
        </div>
        <HeroMap />
      </div>
    </section>
  );
}

function Metrics() {
  const art = [<Migration key="a" />, <Orbit key="b" />, <MiniBars key="c" />];
  return (
    <section className="metrics dark" aria-label={ui.headings.metrics} data-live>
      <ul className="wrap">
        {hero.proof.map((p, i) => (
          <li key={p.value} className={`metric m${i} reveal`}>
            <p className="metric-value"><CountUp value={p.value} /></p>
            <p className="metric-label">{p.label}</p>
            {art[i]}
          </li>
        ))}
      </ul>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="block light" aria-labelledby="about-title" data-live>
      <div className="wrap about">
        <div>
          <Head id="about" title={ui.headings.about} />
          {about.map((p) => <p key={p} className="about-p reveal">{p}</p>)}
        </div>
        <ol className="arch">
          {system.map((layer, i) => (
            <li key={layer.title} className={`layer l${i} reveal`}>
              <div className="layer-head"><h3>{layer.title}</h3><p>{layer.note}</p></div>
              <ul>{layer.nodes.map((n) => <li key={n}>{n}</li>)}</ul>
              {i < system.length - 1 && <span className="pipes" aria-hidden="true"><i /><i /><i /></span>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="work" className="block dark work" aria-labelledby="work-title" data-live>
      <div className="wrap">
        <Head id="work" title={ui.headings.work} />
        <ol className="jobs">
          {experience.map((job, j) => (
            <li key={job.company} className={`job j${j}`}>
              <header className="reveal">
                <p className="period">{job.period}</p>
                <h3>{job.company}</h3>
                <p className="role">{job.role}</p>
                <ul className="tags">{job.stack.map((s) => <li key={s}>{s}</li>)}</ul>
              </header>
              <ol className="cases">
                {job.points.map((point, i) => {
                  const { title, Figure } = figures[job.company][i];
                  return (
                    <li key={point} className="case reveal">
                      <div className="plate"><Figure /></div>
                      <h4>{title}</h4>
                      <p>{point}</p>
                    </li>
                  );
                })}
              </ol>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section id="products" className="block deep" aria-labelledby="products-title">
      <div className="wrap"><Head id="products" title={ui.headings.products} /></div>
      <ul className="products">
        {products.map((p, i) => {
          const { tone, Figure } = productArt[p.name];
          return (
            <li key={p.name} className={`product t-${tone}${i % 2 ? " flip" : ""}`} data-live>
              <div className="wrap product-in">
                <div className="product-copy reveal">
                  <h3>{p.name}</h3>
                  <p className="product-what">{p.what}</p>
                  <p className="product-mine"><b>{ui.myPart}</b>{p.mine}</p>
                  <a className="btn tone" href={p.url} {...ext}>{ui.visit} {host(p.url)}<ArrowUpRight size={18} aria-hidden="true" /></a>
                </div>
                <a className="stage reveal" href={p.url} {...ext} tabIndex={-1} aria-label={`${ui.visit} ${host(p.url)}`}><Figure /></a>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function OpenSource() {
  const [arrow, mypy] = openSource;
  const b = benchmarks[arrow.repo];
  const head = (pr: typeof arrow) => (
    <header className="pr-head">
      <a className="gh" href={pr.url} {...ext} aria-label={`${pr.repo} #${pr.number} on GitHub`}><GithubLogo size={26} aria-hidden="true" /></a>
      <p>{pr.repo} <span>#{pr.number}</span></p>
      <em>{pr.status}</em><small>{pr.lang}</small>
    </header>
  );
  return (
    <section id="open-source" className="block dark oss" aria-labelledby="open-source-title" data-live>
      <div className="wrap">
        <Head id="open-source" title={ui.headings.openSource} />
        <div className="oss-grid">
          <article className="pr arrow reveal">
            {head(arrow)}
            <h3>{arrow.title}</h3>
            <div className="speed"><p className="big">50<span>x</span></p><p className="speed-note">{arrow.impact}</p></div>
            <dl className="bench" style={css({ "--ratio": b.ratio })}>
              <div className="before"><dt>{b.before.label}<b>{b.before.value}</b></dt><dd aria-hidden="true"><span /></dd></div>
              <div className="after"><dt>{b.after.label}<b>{b.after.value}</b></dt><dd aria-hidden="true"><span /></dd></div>
            </dl>
            <a className="btn ghost" href={arrow.url} {...ext}>{ui.viewPullRequest}<ArrowUpRight size={18} aria-hidden="true" /></a>
          </article>
          <article className="pr mypy reveal">
            {head(mypy)}
            <h3>{mypy.title}</h3>
            <pre aria-label="Illustrative Python snippet with conditional overloads"><code>
              <span><i>if</i> flag:</span>
              <span>    <u>@overload</u></span>
              <span>    <i>def</i> f(x: int) -&gt; int: ...</span>
              <span>    <u>@overload</u></span>
              <span>    <i>def</i> f(x: str) -&gt; str: ...</span>
              <span><i>def</i> f(x): <i>return</i> x</span>
            </code></pre>
            <ul className="parsers"><li>Parser one<b>no crash</b></li><li>Parser two<b>no crash</b></li></ul>
            <p className="impact">{mypy.impact}</p>
            <a className="btn ghost" href={mypy.url} {...ext}>{ui.viewPullRequest}<ArrowUpRight size={18} aria-hidden="true" /></a>
          </article>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="block deep" aria-labelledby="projects-title" data-live>
      <div className="wrap">
        <Head id="projects" title={ui.headings.projects} />
        <ul className="projects">
          {projects.map((p, i) => {
            const Figure = projectArt[p.name];
            return (
              <li key={p.name} className={`project p${i} reveal`}>
                <div className="project-art"><Figure /></div>
                <div className="project-copy">
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>
                  <ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                  <a className="btn ghost" href={p.repo} {...ext} aria-label={`${ui.viewCode}: ${p.name}`}><GithubLogo size={20} aria-hidden="true" />{ui.viewCode}</a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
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
        <Metrics />
        <About />
        <Experience />
        <Products />
        <OpenSource />
        <section id="stack" className="block light" aria-labelledby="stack-title" data-live>
          <div className="wrap"><Head id="stack" title={ui.headings.stack} /><StackMap /></div>
        </section>
        <Projects />
      </main>
      <footer id="contact" className="contact" data-live>
        <div className="wrap">
          <h2 className="reveal">{ui.headings.contact}</h2>
          <a className="mail reveal" href={links.email}><span>{address}</span><ArrowUpRight aria-hidden="true" /></a>
          <div className="actions"><CopyAddress address={address} /><Socials /></div>
          <p className="sign">{hero.name} · {hero.role}</p>
        </div>
      </footer>
    </>
  );
}
