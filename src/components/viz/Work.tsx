import { css, Node, Wire } from "./kit";

const Frame = ({ children, label }: { children: React.ReactNode; label: string }) => (
  <svg viewBox="0 0 360 190" className="fig" role="img" aria-label={label}>{children}</svg>
);

function Tenants() {
  const cells = (x: number, tone: string) => Array.from({ length: 12 }, (_, i) => (
    <rect key={i} x={x + (i % 3) * 22} y={48 + Math.floor(i / 3) * 22} width={16} height={16} rx={2} className={`cell t-${tone}`} style={css({ "--delay": `${i * 0.22}s` })} />
  ));
  return (
    <Frame label="Workspaces moving to a new platform in stages, with a rollback path">
      <text x="14" y="28">old platform</text><text x="346" y="28" textAnchor="end">new platform</text>
      {cells(20, "muted")}{cells(276, "mint")}
      <Wire d="M96 72C150 40 210 40 264 72" tone="mint" speed={2.2} />
      <Wire d="M264 122C210 158 150 158 96 122" tone="amber" speed={4} />
      <text x="180" y="40" textAnchor="middle" className="sub">staged rollout</text>
      <text x="180" y="176" textAnchor="middle" className="sub">rollback per workspace</text>
    </Frame>
  );
}

function Streams() {
  return (
    <Frame label="One customer stream is closed at the gateway while the others keep flowing">
      <rect x="14" y="20" width="76" height="150" rx="5" className="box" /><text x="52" y="100" textAnchor="middle">gateway</text>
      {[44, 78, 146].map((y, i) => <g key={y}><Wire d={`M90 ${y}H262`} speed={1.8 + i * 0.4} /><Node x={262} y={y - 13} w={84} h={26} label={`stream ${["A", "B", "D"][i]}`} /></g>)}
      <g className="closing"><Wire d="M90 112H262" tone="coral" speed={2} /></g>
      <path d="M116 102l20 20m0-20l-20 20" className="cross" />
      <Node x={262} y={99} w={84} h={26} label="stream C" tone="coral" />
    </Frame>
  );
}

function Billing() {
  return (
    <Frame label="Card and crypto payments pass through one check so access is granted once">
      <Node x={6} y={24} w={108} h={42} label="Stripe" tone="violet" />
      <Node x={6} y={110} w={108} h={42} label="USDC / SOL" tone="mint" />
      <Wire d="M114 45C136 45 128 95 150 95" tone="violet" speed={2.4} />
      <Wire d="M114 131C136 131 128 95 150 95" tone="mint" speed={3} delay={1} />
      <path d="M185 60l35 35-35 35-35-35Z" className="box" /><text x="185" y="100" textAnchor="middle">once</text>
      <Wire d="M220 95H254" tone="amber" speed={1.4} />
      <Node x={254} y={74} w={98} h={42} label="Provision" tone="amber" />
      <text x="180" y="180" textAnchor="middle" className="sub">repeat events change nothing</text>
    </Frame>
  );
}

function Api() {
  return (
    <Frame label="REST requests served by FastAPI and Node.js backed by PostgreSQL">
      <Node x={8} y={74} w={80} h={42} label="REST" tone="cyan" />
      <Wire d="M88 88C112 88 106 49 130 49" speed={2} /><Wire d="M88 102C112 102 106 141 130 141" speed={2.6} />
      <Node x={130} y={28} w={92} h={42} label="FastAPI" tone="mint" /><Node x={130} y={120} w={92} h={42} label="Node.js" tone="mint" />
      <Wire d="M222 49C246 49 240 95 262 95" tone="violet" speed={2.2} /><Wire d="M222 141C246 141 240 95 262 95" tone="violet" speed={2.8} />
      <Node x={262} y={74} w={92} h={42} label="Postgres" tone="violet" />
    </Frame>
  );
}

function Cache() {
  return (
    <Frame label="Redis caching in front of busy endpoints, and migrations applied while the database stays up">
      <Node x={8} y={30} w={96} h={42} label="Endpoint" />
      <Wire d="M104 51H196" tone="coral" speed={1.2} /><Node x={196} y={30} w={96} h={42} label="Redis" tone="coral" />
      <Wire d="M56 72V128H196" tone="violet" speed={4} /><Node x={196} y={108} w={96} h={42} label="Postgres" tone="violet" />
      <rect x="8" y="164" width="344" height="8" rx="4" className="track" /><rect x="8" y="164" width="344" height="8" rx="4" className="sweep" />
      <text x="8" y="154" className="sub">migrating, still serving</text>
    </Frame>
  );
}

function Pipeline() {
  const steps = [["Docker", "image"], ["GitLab", "CI/CD"], ["Helm", "release"]];
  return (
    <Frame label="Services packaged in Docker and released through GitLab CI/CD and Helm">
      <Wire d="M30 95H330" tone="amber" speed={2.4} />
      {steps.map(([a, b], i) => <Node key={a} x={10 + i * 122} y={68} w={96} h={54} label={a} sub={b} tone="amber" />)}
    </Frame>
  );
}

export const figures: Record<string, { title: string; Figure: () => React.ReactElement }[]> = {
  CLR3: [{ title: "Platform migration", Figure: Tenants }, { title: "Gateway controls", Figure: Streams }, { title: "Billing and provisioning", Figure: Billing }],
  "Soft Suave Technologies": [{ title: "APIs", Figure: Api }, { title: "Caching and migrations", Figure: Cache }, { title: "Releases", Figure: Pipeline }],
};
