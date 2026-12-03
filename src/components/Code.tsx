/* A small highlighter for the Python and YAML excerpts. */
const token = /(#.*$|"[^"]*"|'[^']*'|\b(?:def|for|in|if|else|and|return|str|int)\b|\b\d+\b|^\s*(?:- )?[\w-]+(?=:(?:\s|$)))/g;

function paint(line: string) {
  return line.split(token).map((part, i) => {
    if (i % 2 === 0) return part;
    const kind = part.startsWith("#") ? "c" : /^["']/.test(part) ? "s" : /^\d/.test(part) ? "n" : /^(def|for|in|if|else|and|return|str|int)$/.test(part.trim()) ? "k" : "p";
    return <span key={i} className={`t-${kind}`}>{part}</span>;
  });
}

export function Code({ blocks, marked }: { blocks: { from: number; text: string }[]; marked: number[] }) {
  return (
    <pre tabIndex={0}>
      <code>
        {blocks.map((block, b) => (
          <span key={block.from}>
            {b > 0 && <span className="line gap"><span className="no" /><span>⋮</span></span>}
            {block.text.split("\n").map((line, i) => {
              const no = block.from + i;
              return (
                <span key={no} className={`line${marked.includes(no) ? " key" : ""}`} style={{ animationDelay: `${(b * block.text.split("\n").length + i) * 28}ms` }}>
                  <span className="no">{no}</span>
                  <span>{paint(line)}</span>
                </span>
              );
            })}
          </span>
        ))}
      </code>
    </pre>
  );
}
