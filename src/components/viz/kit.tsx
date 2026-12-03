/* Shared drawing pieces for the diagrams. */
export const css = (v: Record<string, string | number>) => v as React.CSSProperties;

export function Wire({ d, tone = "cyan", speed = 3, packets = true, delay = 0 }: { d: string; tone?: string; speed?: number; packets?: boolean; delay?: number }) {
  return (
    <g className={`wire t-${tone}`}>
      <path d={d} className="wire-base" />
      {packets && <path d={d} pathLength={600} className="wire-flow" style={css({ "--speed": `${speed}s`, "--delay": `${-delay}s` })} />}
    </g>
  );
}

export function Node({ x, y, w, h = 46, label, sub, tone = "cyan" }: { x: number; y: number; w: number; h?: number; label: string; sub?: string; tone?: string }) {
  return (
    <g className={`node t-${tone}`}>
      <rect x={x} y={y} width={w} height={h} rx={4} />
      <path d={`M${x} ${y + 4}v${h - 8}`} className="node-edge" />
      <text x={x + 14} y={y + (sub ? h / 2 - 3 : h / 2 + 5)}>{label}</text>
      {sub && <text x={x + 14} y={y + h / 2 + 14} className="sub">{sub}</text>}
    </g>
  );
}
