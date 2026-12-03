import { css, Node, Wire } from "./kit";

function Batching() {
  return (
    <svg viewBox="0 0 640 300" className="fig" role="img" aria-label="Requests gathered into dynamic batches, run on ONNX Runtime behind FastAPI, with latency metrics">
      {[40, 92, 144, 196, 248].map((y, i) => (
        <g key={y}><Wire d={`M16 ${y}C100 ${y} 90 144 166 144`} tone="violet" speed={2 + i * 0.37} delay={i * 0.8} /><circle cx="16" cy={y} r="5" className="req" /></g>
      ))}
      <rect x="166" y="104" width="112" height="80" rx="6" className="box" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={180 + (i % 4) * 22} y={118 + Math.floor(i / 4) * 22} width="16" height="16" rx="2" className="batch" style={css({ "--delay": `${i * 0.2}s` })} />)}
      <text x="222" y="210" textAnchor="middle" className="sub">dynamic batch</text>
      <Wire d="M278 144H322" tone="violet" speed={1} />
      <Node x={322} y={118} w={150} h={52} label="ONNX Runtime" sub="behind FastAPI" tone="violet" />
      <Wire d="M472 144H500" tone="mint" speed={1} />
      <g className="hist">{[30, 62, 108, 86, 54, 34, 22].map((h, i) => <rect key={i} x={502 + i * 19} y={200 - h} width="13" height={h} rx="2" style={css({ "--delay": `${-i * 0.4}s` })} />)}</g>
      <path d="M498 202h138" className="axis" /><text x="567" y="226" textAnchor="middle" className="sub">latency metrics</text>
      <Wire d="M397 170V252H460" tone="muted" speed={3} /><text x="470" y="257" className="sub">PostgreSQL</text>
    </svg>
  );
}

function Retrieval() {
  const pts = [[262, 70], [292, 104], [338, 62], [372, 118], [308, 152], [262, 188], [356, 190], [398, 82], [330, 232], [388, 236], [276, 250], [410, 160]];
  return (
    <svg viewBox="0 0 440 300" className="fig" role="img" aria-label="PDF, DOCX and Markdown files searched as vectors in pgvector, with Redis caching">
      {["PDF", "DOCX", "MD"].map((l, i) => (
        <g key={l}>
          <path d={`M16 ${34 + i * 84}h54l18 18v50H16Z`} className="doc" /><text x="52" y={82 + i * 84} textAnchor="middle">{l}</text>
          <Wire d={`M88 ${68 + i * 84}C160 ${68 + i * 84} 170 150 232 150`} tone="cyan" speed={2.2 + i * 0.4} />
        </g>
      ))}
      <rect x="232" y="30" width="196" height="240" rx="8" className="box" />
      {pts.map(([x, y], i) => <g key={i}>{i < 4 && <path d={`M326 138L${x} ${y}`} className="near" style={css({ "--delay": `${i * 0.5}s` })} />}<circle cx={x} cy={y} r={i < 4 ? 6 : 4} className={i < 4 ? "vec hit" : "vec"} /></g>)}
      <path d="M326 128l10 10-10 10-10-10Z" className="query" />
      <text x="330" y="290" textAnchor="middle" className="sub">pgvector search · Redis cache</text>
    </svg>
  );
}

function Deploy() {
  const steps = [["git merge", "every change"], ["GitHub Actions", "build"], ["Docker", "image"], ["Cloud Run", "FastAPI live"]];
  return (
    <svg viewBox="0 0 640 150" className="fig" role="img" aria-label="Each merge goes through GitHub Actions and Docker to Google Cloud Run">
      <Wire d="M40 62H600" tone="mint" speed={2.6} />
      {steps.map(([a, b], i) => <Node key={a} x={4 + i * 166} y={32} w={134} h={60} label={a} sub={b} tone="mint" />)}
      <rect x="4" y="122" width="632" height="6" rx="3" className="track" /><rect x="4" y="122" width="632" height="6" rx="3" className="sweep" />
    </svg>
  );
}

export const projectArt: Record<string, () => React.ReactElement> = {
  NeuralServe: Batching,
  "AI Document Intelligence": Retrieval,
  CloudDeployX: Deploy,
};
