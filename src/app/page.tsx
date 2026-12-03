import { ArrowUpRight, EnvelopeSimple, GithubLogo, GitPullRequest, LinkedinLogo, Plus } from "@phosphor-icons/react/dist/ssr";
import { about, benchmarkRatios, experience, hero, links, openSource, projectFlows, projects, ui } from "@/content";
import { ShredField } from "@/components/ShredField";

const mail = links.email.replace("mailto:", "");
const bare = (url: string) => url.replace(/^https:\/\/(www\.)?/, "");
const ext = { target: "_blank", rel: "noreferrer" } as const;
const v = (vars: Record<string, string | number>) => vars as React.CSSProperties;

function Nav() {
  return (
    <header className="nav">
      <a href="#top" className="nav-name">{hero.name.split(" ")[0]}</a>
      <nav aria-label="Sections">
        <a href="#about">{ui.nav.about}</a>
        <a href="#experience">{ui.nav.experience}</a>
        <a href="#open-source">{ui.nav.openSource}</a>
        <a href="#projects">{ui.nav.projects}</a>
      </nav>
      <a href="#contact" className="nav-contact">{ui.nav.contact}</a>
    </header>
  );
}

function Hero() {
  const [first, ...others] = hero.name.split(" ");
  const last = others.join(" ");
  return (
    <section className="hero" id="top">
      <div className="hero-visual">
        <ShredField />
        <p className="hero-caption">{ui.visualCaption}</p>
      </div>
      <div className="wrap hero-copy">
        <p className="hero-role rise" style={v({ "--d": "0ms" })}>{hero.role}</p>
        <h1 className="hero-name rise" style={v({ "--d": "60ms", "--len": Math.max(first.length, last.length) })}>
          <span>{first}</span> <span>{last}</span>
        </h1>
        <div className="hero-row rise" style={v({ "--d": "140ms" })}>
          <p className="hero-tagline">{hero.tagline}</p>
          <div className="hero-actions">
            <a className="btn btn-solid" href={links.email}><EnvelopeSimple size={18} aria-hidden />{ui.heroPrimary}</a>
            <a className="btn" href={links.github} {...ext}><GithubLogo size={18} aria-hidden />{ui.heroSecondary}</a>
            <a className="btn btn-icon" href={links.linkedin} {...ext} aria-label={ui.linkLabels.linkedin}><LinkedinLogo size={20} aria-hidden /></a>
          </div>
        </div>
      </div>
      <ul className="wrap proof">
        {hero.proof.map((p, i) => (
          <li key={p.label} className="rise" style={v({ "--d": `${220 + i * 55}ms` })}>
            <strong>{p.value}</strong>
            <span>{p.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function About() {
  const sentences = about.map((s) => s.split(" "));
  const total = sentences.reduce((n, s) => n + s.length, 0);
  let i = 0;
  return (
    <section className="section" id="about" aria-labelledby="about-h">
      <div className="wrap">
        <h2 id="about-h" className="label">{ui.headings.about}</h2>
        <div className="statement" style={v({ "--n": total })}>
          {sentences.map((words, s) => (
            <p key={s}>
              {words.map((word) => {
                const n = i++;
                return <span key={n} className="word" style={v({ "--i": n })}>{word} </span>;
              })}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

const VISIBLE = 4;
const Points = ({ items }: { items: string[] }) => (
  <ul className="duties">{items.map((p) => <li key={p}>{p}</li>)}</ul>
);

function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="work-h">
      <div className="wrap">
        <h2 id="work-h" className="title">{ui.headings.experience}</h2>
        {experience.map((job, i) => (
          <article className={`job ${i === 0 ? "job-lead" : ""}`} key={job.company}>
            <div className="job-side">
              <h3>{job.company}</h3>
              <p className="job-role">{job.role}</p>
              <p className="mono dim">{job.period}</p>
              <ul className="stack mono">{job.stack.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
            <div className="job-body">
              <p className="job-summary">{job.summary}</p>
              <Points items={job.points.slice(0, VISIBLE)} />
              {job.points.length > VISIBLE && (
                <details className="rest">
                  <summary>
                    <Plus size={16} aria-hidden />
                    <span className="when-closed">{job.points.length - VISIBLE} {ui.morePoints}</span>
                    <span className="when-open">{ui.fewerPoints}</span>
                  </summary>
                  <Points items={job.points.slice(VISIBLE)} />
                </details>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function OpenSource() {
  return (
    <section className="section" id="open-source" aria-labelledby="oss-h">
      <div className="wrap">
        <h2 id="oss-h" className="title">{ui.headings.openSource}</h2>
        <div className="pulls">
          {openSource.map((item) => {
            const ratios = benchmarkRatios[item.repo];
            const clauses = item.impact.split(/(?<=[,;]) /);
            return (
              <article className="pull reveal" key={item.url}>
                <div className="pull-head mono">
                  <span className="repo">{item.repo}</span>
                  <span>{item.lang}</span>
                  <span className="status"><GitPullRequest size={15} aria-hidden />{item.status}</span>
                </div>
                <div className={`impact ${ratios ? "impact-bench" : ""}`}>
                  {clauses.map((c, i) => (
                    <p key={c}>
                      {c}{" "}
                      {ratios?.[i] !== undefined && (
                        <span className="bars" aria-hidden="true">
                          <span className="bar bar-before" style={v({ "--w": 1 })} />
                          <span className="bar bar-after" style={v({ "--w": ratios[i] })} />
                        </span>
                      )}
                    </p>
                  ))}
                </div>
                <h3>{item.title}</h3>
                <p className="dim">{item.summary}</p>
                <a className="more" href={item.url} {...ext}>
                  {ui.viewPullRequest}<span className="sr-only"> ({item.repo})</span><ArrowUpRight size={16} aria-hidden />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="proj-h">
      <div className="wrap">
        <h2 id="proj-h" className="title">{ui.headings.projects}</h2>
        <div className="projects">
          {projects.map((p) => {
            const flow = projectFlows[p.name] ?? [];
            return (
              <article className="project reveal" key={p.name}>
                <h3>{p.name}</h3>
                <p className="project-summary">{p.summary}</p>
                <ol className="flow mono" style={v({ "--steps": flow.length })}>
                  {flow.map((step) => <li key={step}>{step}</li>)}
                </ol>
                <ul className="points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
                <ul className="stack mono">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                <a className="more" href={p.repo} {...ext}>
                  {ui.viewCode}<span className="sr-only"> ({p.name})</span><ArrowUpRight size={16} aria-hidden />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const rows = [
    { label: ui.linkLabels.github, text: bare(links.github), url: links.github },
    { label: ui.linkLabels.linkedin, text: bare(links.linkedin), url: links.linkedin },
    { label: ui.linkLabels.email, text: mail, url: links.email },
  ];
  return (
    <footer className="footer" id="contact">
      <div className="wrap">
        <h2 className="footer-title">{ui.headings.footer}</h2>
        <a className="footer-mail" href={links.email}>{mail}</a>
        <ul className="footer-links">
          {rows.map((l) => (
            <li key={l.url}>
              <a href={l.url} {...(l.url.startsWith("http") ? ext : {})}>
                <span className="dim">{l.label}</span>
                <span>{l.text}</span>
                <ArrowUpRight size={18} aria-hidden />
              </a>
            </li>
          ))}
        </ul>
        <p className="dim mono sign">{hero.name}, {hero.role}</p>
      </div>
    </footer>
  );
}

export default function Page() {
  return (
    <>
      <a href="#main" className="skip">{ui.skipToContent}</a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <OpenSource />
        <Projects />
      </main>
      <Footer />
    </>
  );
}
