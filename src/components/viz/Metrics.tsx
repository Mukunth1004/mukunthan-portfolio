import { css } from "./kit";
import { products } from "@/content";

/* Workspaces crossing from the old platform to the new one, with the way back kept open. */
export function Migration() {
  return (
    <div className="mig" aria-hidden="true">
      <div className="mig-grid mig-old">{Array.from({ length: 40 }, (_, i) => <i key={i} style={css({ "--delay": `${((i * 7) % 40) * 0.12}s` })} />)}</div>
      <div className="mig-path"><span /><small>rollback path</small></div>
      <div className="mig-grid mig-new">{Array.from({ length: 40 }, (_, i) => <i key={i} style={css({ "--delay": `${((i * 7) % 40) * 0.12}s` })} />)}</div>
    </div>
  );
}

export function Orbit() {
  return (
    <ul className="four">
      {products.map((p, i) => <li key={p.name} style={css({ "--i": i })}><span>{p.name}</span></li>)}
    </ul>
  );
}

export function MiniBars() {
  return (
    <div className="mini" aria-hidden="true">
      <p><span>before</span><i className="mini-old" /></p>
      <p><span>after</span><i className="mini-new" /></p>
    </div>
  );
}
