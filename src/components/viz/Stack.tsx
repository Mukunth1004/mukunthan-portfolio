import { ArrowsLeftRight, Database, Graph, PlugsConnected } from "@phosphor-icons/react/dist/ssr";
import { siDocker, siFastapi, siGithubactions, siGitlab, siKubernetes, siLinux, siNextdotjs, siNginx, siNodedotjs, siPostgresql, siPython, siReact, siRedis, siRust, siSolana, siStripe, siTypescript } from "simple-icons";
import { stack } from "@/content";
import { css } from "./kit";

const marks: Record<string, { path: string }> = {
  Rust: siRust, TypeScript: siTypescript, Python: siPython, Kubernetes: siKubernetes, Docker: siDocker, Linux: siLinux,
  "GitLab CI": siGitlab, "GitHub Actions": siGithubactions, Nginx: siNginx, PostgreSQL: siPostgresql, Redis: siRedis,
  Solana: siSolana, Stripe: siStripe, "Node.js": siNodedotjs, FastAPI: siFastapi, "Next.js": siNextdotjs, React: siReact,
};
const drawn: Record<string, typeof Database> = { SQL: Database, pgvector: Graph, gRPC: ArrowsLeftRight, WebSockets: PlugsConnected };
const tones = ["amber", "cyan", "violet", "mint", "coral"];

function Mark({ name }: { name: string }) {
  const Icon = drawn[name];
  if (Icon) return <Icon size={22} aria-hidden="true" />;
  return <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d={marks[name]?.path} fill="currentColor" /></svg>;
}

export function StackMap() {
  return (
    <div className="stackmap">
      <div className="bus" aria-hidden="true"><span /></div>
      {Object.entries(stack).map(([group, items], g) => (
        <div key={group} className={`lane t-${tones[g]}`}>
          <h3>{group}</h3>
          <ul>
            {items.map((item, i) => <li key={item} style={css({ "--delay": `${g * 0.5 + i * 0.35}s` })}><Mark name={item} />{item}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}
