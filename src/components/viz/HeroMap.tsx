import { css, Node, Wire } from "./kit";

const hex = (x: number, y: number, r = 15) =>
  `M${x} ${y - r}L${x + r * 0.87} ${y - r / 2}V${y + r / 2}L${x} ${y + r}L${x - r * 0.87} ${y + r / 2}V${y - r / 2}Z`;

const log = [
  ["gateway", "stream open", "gRPC"],
  ["gateway", "stream open", "WebSocket"],
  ["migrate", "workspace moved", "rollback ready"],
  ["billing", "payment confirmed", "provision once"],
  ["gateway", "one stream closed", "others flowing"],
  ["deploy", "release rolled out", "CI/CD"],
];

export function HeroMap() {
  return (
    <figure className="heromap" aria-label="Illustration of Solana data flowing from nodes through a gateway to client services on a Kubernetes cluster">
      <svg viewBox="0 0 700 560" role="presentation">
        <g className="cluster">
          <rect x="190" y="26" width="330" height="508" rx="10" />
          <text x="208" y="52">Kubernetes cluster</text>
        </g>
        {[82, 178, 274].map((y, i) => <Wire key={y} d={`M150 ${y + 23}C200 ${y + 23} 190 201 240 201`} tone="mint" speed={2.6 + i * 0.5} delay={i} />)}
        <Wire d="M355 224V268" tone="cyan" speed={1.8} />
        <Wire d="M300 314C300 350 262 344 262 380" tone="amber" speed={2.8} />
        <Wire d="M410 314C410 350 448 344 448 380" tone="amber" speed={3.2} delay={1} />
        {[86, 178, 270, 362].map((y, i) => <Wire key={y} d={`M470 201C520 201 505 ${y + 23} 546 ${y + 23}`} tone="cyan" speed={2.2 + i * 0.35} delay={i * 0.7} />)}

        <Node x={14} y={82} w={136} label="RPC node" sub="Solana" tone="mint" />
        <Node x={14} y={178} w={136} label="ShredStream" sub="UDP shreds" tone="mint" />
        <Node x={14} y={274} w={136} label="Yellowstone" sub="gRPC feed" tone="mint" />

        <g className="core">
          <rect x="240" y="150" width="230" height="74" rx="6" />
          <text x="355" y="183" textAnchor="middle">Rust gateway</text>
          <text x="355" y="206" textAnchor="middle" className="sub">gRPC · WebSocket</text>
        </g>
        <Node x={262} y={268} w={186} label="Platform services" tone="amber" />
        <Node x={204} y={380} w={134} label="PostgreSQL" tone="violet" />
        <Node x={372} y={380} w={134} label="Redis" tone="coral" />

        {["Trading tools", "Developers", "Streams", "Billing"].map((l, i) => <Node key={l} x={546} y={86 + i * 92} w={150} label={l} tone="cyan" />)}

        <g className="pods">
          {[238, 276, 314, 352, 390, 428, 466].map((x, i) => (
            <g key={x}>
              <path d={hex(x, 92)} />
              <path d={hex(x, 92, 7)} className="pod-in" style={css({ "--delay": `${i * -0.9}s` })} />
            </g>
          ))}
          {[285, 323, 361, 399, 437].map((x, i) => (
            <g key={x}>
              <path d={hex(x - 4, 482)} />
              <path d={hex(x - 4, 482, 7)} className="pod-in" style={css({ "--delay": `${i * -1.3}s` })} />
            </g>
          ))}
        </g>
      </svg>
      <div className="term" aria-hidden="true">
        <div className="term-roll">
          {[...log, ...log].map(([a, b, c], i) => (
            <p key={i}><b>{a}</b><span>{b}</span><em>{c}</em></p>
          ))}
        </div>
      </div>
    </figure>
  );
}
