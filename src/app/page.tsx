import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react/dist/ssr";
import { about, benchmark, chapters, experience, hero, links, openSource, products, projects, stack, ui } from "@/content";
import { CopyAddress } from "@/components/CopyAddress";
import { Header } from "@/components/Header";
import { SlicedName } from "@/components/SlicedName";

const address = links.email.replace("mailto:", "");
const host = (url: string) => url.replace(/^https:\/\//, "");
const when = (period: string) => period.replace(" – ", " to ");
const ext = { target: "_blank", rel: "noreferrer" } as const;
const vars = (v: Record<string, string | number>) => v as React.CSSProperties;

function Contacts() {
  return (
    <>
      <a className="line-link" href={links.email}>{ui.email}</a>
      <a className="line-link" href={links.github} {...ext}>{ui.github}</a>
      <a className="line-link" href={links.linkedin} {...ext}>{ui.linkedin}</a>
    </>
  );
}

function Hero() {
  const [first, ...rest] = hero.name.toUpperCase().split(" ");
  return (
    <section id="top" className="hero">
      <SlicedName label={hero.name} lines={[{ text: first, className: "wide" }, { text: rest.join(" "), className: "tall" }]} />
      <div className="hero-foot">
        <p className="hero-role">{hero.role}</p>
        <p className="hero-tagline">{hero.tagline}</p>
        <div className="hero-links"><Contacts /></div>
      </div>
      <span id="hero-end" />
    </section>
  );
}

/* The first paragraph, with the three things it names marked as they are read. */
function Marked({ text, phrases }: { text: string; phrases: string[] }) {
  const parts = text.split(new RegExp(`(${phrases.join("|")})`));
  return <>{parts.map((part, i) => (phrases.includes(part) ? <mark key={i}>{part}</mark> : part))}</>;
}

function Profile() {
  return (
    <section className="profile" aria-label="About">
      <p className="statement"><Marked text={about[0]} phrases={["RPC nodes", "real-time data streams", "the platform that sells them"]} /></p>
      <p className="aside">{about[1]}</p>
    </section>
  );
}

function Numbers() {
  return (
    <section className="numbers" aria-label={ui.numbers}>
      {hero.proof.map((p, i) => {
        const lead = p.value.startsWith("Up to ") ? "Up to" : "";
        return (
          <div key={p.value} className={`number n${i}`}>
            <p className="figure">
              {lead && <em>{lead}</em>}
              <span>{p.value.replace("Up to ", "")}</span>
            </p>
            <p className="figure-label">{p.label}</p>
          </div>
        );
      })}
    </section>
  );
}

function Work() {
  const [now, before] = experience;
  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <h2 id="work-title" className="sr-only">{ui.work}</h2>
      <article className="spread">
        <header className="spread-head">
          <h3>{now.company}</h3>
          <p className="spread-role">{now.role}</p>
          <p className="spread-when">{when(now.period)}</p>
          <p className="spread-stack">{now.stack.join(", ")}</p>
        </header>
        <div className="chapters">
          {now.points.map((point, i) => (
            <div key={point} className="chapter">
              <h4>{chapters[now.company][i]}</h4>
              <p>{point}</p>
            </div>
          ))}
        </div>
      </article>
      <article className="earlier">
        <header>
          <h3>{before.company}</h3>
          <p>{before.role}, {when(before.period)}</p>
        </header>
        <div className="earlier-cols">
          {before.points.map((point, i) => (
            <div key={point}>
              <h4>{chapters[before.company][i]}</h4>
              <p>{point}</p>
            </div>
          ))}
        </div>
        <p className="spread-stack">{before.stack.join(", ")}</p>
      </article>
    </section>
  );
}

function Shot({ slug, name, height, className = "" }: { slug: string; name: string; height: number; className?: string }) {
  return (
    <div className={`shot ${className}`}>
      <img src={`/work/${slug}-long.jpg`} alt={`The ${name} website`} width={1800} height={height} loading="lazy" decoding="async" />
    </div>
  );
}

function Facts({ p }: { p: (typeof products)[number] }) {
  return (
    <div className="facts">
      <p className="what">{p.what}</p>
      <p className="mine"><span>{ui.myPart}</span>{p.mine}</p>
      <a className="visit" href={p.url} {...ext}>{ui.visit} {host(p.url)}<ArrowUpRight size={22} aria-hidden="true" /></a>
    </div>
  );
}

function Products() {
  const [nodes, shreds, quants, preconfs] = products;
  return (
    <section id="products" aria-labelledby="products-title">
      <h2 id="products-title" className="banner">{ui.products}</h2>

      <article className="case nodes">
        <h3 className="fit" style={vars({ "--em": "var(--em-nodes)" })}><span>{nodes.name}</span></h3>
        <div className="nodes-body">
          <Facts p={nodes} />
          <a href={nodes.url} {...ext} className="frame" tabIndex={-1} aria-hidden="true"><Shot slug="nolimitnodes" name={nodes.name} height={1950} /></a>
        </div>
      </article>

      <article className="case shreds">
        <a href={shreds.url} {...ext} className="frame" tabIndex={-1} aria-hidden="true"><Shot slug="shredstream" name={shreds.name} height={1475} /></a>
        <div className="shreds-body">
          <h3>Shred<wbr />Stream<i>.sh</i></h3>
          <Facts p={shreds} />
        </div>
      </article>

      <article className="case quants">
        <h3 className="fit" style={vars({ "--em": "var(--em-quants)" })}><span>{quants.name}</span></h3>
        <p className="verbs" aria-hidden="true">
          <span>Ask the assistant</span>
          <span>Backtest it</span>
          <span>Trade it live</span>
        </p>
        <Facts p={quants} />
      </article>

      <article className="case preconfs">
        <div className="preconfs-copy">
          <h3>{preconfs.name}</h3>
          <p className="days">Launched in <b>two days.</b></p>
          <Facts p={preconfs} />
        </div>
        <a href={preconfs.url} {...ext} className="frame stack-shots" tabIndex={-1} aria-hidden="true">
          <Shot slug="preconfs" name={preconfs.name} height={2188} />
          <img className="phone" src="/work/preconfs-mob.jpg" alt="" width={780} height={1688} loading="lazy" decoding="async" />
        </a>
      </article>
    </section>
  );
}

function PrLine({ pr }: { pr: (typeof openSource)[number] }) {
  return (
    <p className="pr-line">
      <a href={pr.url} {...ext} aria-label={`${pr.repo} pull request ${pr.number} on GitHub`}><GithubLogo size={30} weight="fill" aria-hidden="true" /></a>
      <span>{pr.repo} #{pr.number}</span>
      <span>{pr.lang}</span>
      <strong>{pr.status}</strong>
    </p>
  );
}

function OpenSource() {
  const [arrow, mypy] = openSource;
  return (
    <section id="open-source" className="oss" aria-labelledby="oss-title">
      <h2 id="oss-title">{ui.openSource}</h2>
      <article className="arrow">
        <PrLine pr={arrow} />
        <h3>{arrow.title}</h3>
        <p className="versus">
          <span className="was"><span className="sr-only">Before: </span>{benchmark.before[0]}<small>{benchmark.before[1]}</small></span>
          <span className="now"><span className="sr-only">After: </span>{benchmark.after[0]}<small>{benchmark.after[1]}</small></span>
        </p>
        <div className="race" aria-hidden="true" style={vars({ "--ratio": benchmark.ratio })}><i /><i /></div>
        <p className="race-note">{arrow.impact.split(" (")[0]}. {ui.sameSpeed}</p>
        <a className="line-link" href={arrow.url} {...ext}>{ui.viewPullRequest}</a>
      </article>
      <article className="mypy">
        <PrLine pr={mypy} />
        <h3>{mypy.title}</h3>
        <p className="fixed"><s>crash</s> {mypy.impact.replace("Crash ", "")}.</p>
        <a className="line-link" href={mypy.url} {...ext}>{ui.viewPullRequest}</a>
      </article>
    </section>
  );
}

function Stack() {
  return (
    <section className="toolbox" aria-labelledby="stack-title">
      <h2 id="stack-title">{ui.stack}</h2>
      <dl>
        {Object.entries(stack).map(([group, items]) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>{items.map((item) => <span key={item}>{item}</span>)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="projects" aria-labelledby="projects-title">
      <h2 id="projects-title" className="banner">{ui.projects}</h2>
      <ul>
        {projects.map((p) => (
          <li key={p.name}>
            <a href={p.repo} {...ext}>
              <h3>{p.name}</h3>
              <p className="project-summary">{p.summary}</p>
              <p className="project-meta">{p.stack.join(", ")}</p>
              <span className="project-go"><GithubLogo size={28} weight="fill" aria-hidden="true" />{ui.viewCode}</span>
            </a>
          </li>
        ))}
      </ul>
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
        <Profile />
        <Numbers />
        <Work />
        <Products />
        <OpenSource />
        <Stack />
        <Projects />
      </main>
      <footer id="contact" className="contact">
        <h2>{ui.contact}</h2>
        <a className="fit mail" style={vars({ "--em": "var(--em-mail)" })} href={links.email}><span>{address}</span></a>
        <div className="contact-links">
          <CopyAddress address={address} />
          <a className="line-link" href={links.github} {...ext}>{ui.github}</a>
          <a className="line-link" href={links.linkedin} {...ext}>{ui.linkedin}</a>
        </div>
        <p className="sign">{hero.name}, {hero.role}</p>
      </footer>
    </>
  );
}
