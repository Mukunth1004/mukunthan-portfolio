import { css, Node, Wire } from "./kit";

const Frame = ({ children, label }: { children: React.ReactNode; label: string }) => (
  <svg viewBox="0 0 640 380" className="fig" role="img" aria-label={label}>{children}</svg>
);

function Nodes() {
  const out = ["JSON-RPC", "Yellowstone gRPC", "ShredStream"];
  return (
    <Frame label="Solana RPC nodes serving RPC, Yellowstone gRPC and ShredStream through a gateway">
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Wire d={`M150 ${61 + i * 86}C215 ${61 + i * 86} 200 190 260 190`} speed={2.4 + i * 0.4} delay={i} />
          <g className="rack">
            <rect x="24" y={32 + i * 86} width="126" height="58" rx="5" />
            {[0, 1, 2].map((r) => <path key={r} d={`M38 ${48 + i * 86 + r * 13}h62`} />)}
            {Array.from({ length: 4 }, (_, k) => <rect key={k} x={110 + k * 8} y={46 + i * 86} width="4" height="30" className="bar" style={css({ "--delay": `${-(i + k) * 0.35}s` })} />)}
          </g>
        </g>
      ))}
      <g className="core"><rect x="260" y="140" width="132" height="100" rx="8" /><text x="326" y="186" textAnchor="middle">Gateway</text><text x="326" y="210" textAnchor="middle" className="sub">Solana RPC</text></g>
      {out.map((l, i) => (
        <g key={l}>
          <Wire d={`M392 190C430 190 420 ${80 + i * 110} 452 ${80 + i * 110}`} tone={["cyan", "violet", "mint"][i]} speed={1.8 + i * 0.5} />
          <Node x={452} y={56 + i * 110} w={170} h={48} label={l} tone={["cyan", "violet", "mint"][i]} />
        </g>
      ))}
    </Frame>
  );
}

function Shreds() {
  const lanes = [70, 118, 166, 214, 262, 310];
  return (
    <Frame label="Raw Solana shreds streaming over UDP to a registered receiver">
      <text x="24" y="36">Solana shreds</text><text x="616" y="36" textAnchor="end">your receiver</text>
      {lanes.map((y, i) => (
        <g key={y}>
          <path d={`M24 ${y}H500`} className="rail" />
          <g className="shreds" style={css({ "--speed": `${2.2 + ((i * 5) % 6) * 0.45}s` })}>
            {Array.from({ length: 12 }, (_, k) => <rect key={k} x={-96 + k * 56 + ((i * 17 + k * 11) % 22)} y={y - 9} width={(k + i) % 3 === 0 ? 30 : 18} height={18} rx={3} className={(k + i) % 4 === 0 ? "hi" : undefined} />)}
          </g>
        </g>
      ))}
      <rect x="500" y="52" width="116" height="276" rx="8" className="box" />
      <text x="558" y="184" textAnchor="middle">UDP</text><text x="558" y="208" textAnchor="middle" className="sub">your key</text>
      <text x="24" y="360" className="sub">subscription · key registration · trial</text>
    </Frame>
  );
}

function Trading() {
  const c = [[250, 40], [232, 52], [244, 30], [205, 60], [214, 38], [178, 54], [190, 34], [196, 44], [160, 58], [135, 46], [150, 40], [118, 62], [96, 42], [112, 36], [80, 52]];
  const line = c.map(([y, h], i) => `${i ? "L" : "M"}${36 + i * 26} ${y + h / 2}`).join("");
  return (
    <Frame label="Illustration of a price chart with backtesting, live trading and an AI assistant">
      {[80, 140, 200, 260, 320].map((y) => <path key={y} d={`M20 ${y}H420`} className="gridline" />)}
      {c.map(([y, h], i) => {
        const up = i === 0 || y + h / 2 <= c[i - 1][0] + c[i - 1][1] / 2;
        return <g key={i} className={up ? "candle up" : "candle down"} style={css({ "--delay": `${i * 0.18}s` })}><path d={`M${36 + i * 26} ${y - 16}v${h + 32}`} /><rect x={28 + i * 26} y={y} width="16" height={h} rx="2" /></g>;
      })}
      <path d={line} pathLength={100} className="trend" />
      <text x="20" y="36">backtest → live</text>
      <g className="chat">
        <rect x="440" y="24" width="182" height="332" rx="8" className="box" />
        <text x="456" y="52">AI assistant</text>
        {[[76, 132, 0], [122, 150, 1], [198, 118, 0], [244, 150, 1]].map(([y, w, me], i) => (
          <g key={y} className={me ? "msg reply" : "msg"} style={css({ "--delay": `${i * 1.4}s` })}>
            <rect x={me ? 456 : 606 - w} y={y} width={w} height={me ? 60 : 32} rx="6" />
            {(me ? [18, 32, 46] : [16]).map((dy, k) => <path key={dy} d={`M${(me ? 468 : 618 - w)} ${y + dy}h${(me ? w - 28 - k * 22 : w - 28)}`} />)}
          </g>
        ))}
        <rect x="456" y="312" width="150" height="30" rx="6" className="input" /><text x="468" y="332" className="sub">Ask a question</text>
      </g>
    </Frame>
  );
}

function Preconfs() {
  return (
    <Frame label="A transaction's preconfirmation arrives over gRPC ahead of the confirmed block">
      <Node x={24} y={166} w={130} h={50} label="Transaction" tone="coral" />
      <Wire d="M154 180C220 180 220 76 300 76" tone="coral" speed={1.1} />
      <Wire d="M430 76H480" tone="coral" speed={1.1} />
      <Node x={300} y={50} w={130} h={52} label="Preconfirm" sub="over gRPC" tone="coral" />
      <Node x={480} y={50} w={136} h={52} label="Your client" sub="SDK examples" tone="coral" />
      <Wire d="M154 202C220 202 220 302 300 302H480" tone="muted" speed={5} />
      <Node x={480} y={276} w={136} h={52} label="Block" sub="confirmed" tone="muted" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={296 + i * 40} y={287} width="30" height="30" rx="3" className="slot" style={css({ "--delay": `${i * 0.5}s` })} />)}
      <path d="M365 128v132" className="gap" /><text x="380" y="199" className="sub">head start</text>
    </Frame>
  );
}

export const productArt: Record<string, { tone: string; Figure: () => React.ReactElement }> = {
  NoLimitNodes: { tone: "cyan", Figure: Nodes },
  "ShredStream.sh": { tone: "mint", Figure: Shreds },
  "quants.sh": { tone: "amber", Figure: Trading },
  PreConfs: { tone: "coral", Figure: Preconfs },
};
