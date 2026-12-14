import { useMemo, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowUp, Copy, Eye, EyeOff, Plus, Search, Trash2 } from "lucide-react";
import { FieldGrid } from "./fields";
import { blankFor } from "../schema";
import { slugify } from "../data/normalize";
import { imgSrc } from "../api";

const titleOf = (s, item) => String(item[s.titleKey] || "").trim() || `Untitled ${s.itemName}`;

export default function ListEditor({ section: s, items, setItems, api, confirm, toast }) {
  const [sel, setSel] = useState(-1);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("all");
  const rows = useMemo(() => items.map((it, i) => ({ it, i }))
    .filter(({ it }) => filter === "all" || (it.status || "published") === filter)
    .filter(({ it }) => !q || JSON.stringify(it).toLowerCase().includes(q.toLowerCase())), [items, q, filter]);
  const current = sel >= 0 ? items[sel] : null;
  const drafts = items.filter((i) => i.status === "draft").length;

  const uniqueSlug = (base, skip = -1) => { let s2 = base, n = 2; while (items.some((x, i) => i !== skip && x.slug === s2)) s2 = `${base}-${n++}`; return s2; };
  const add = () => {
    const blank = blankFor(s.fields);
    setItems([blank, ...items]); setSel(0); setQ(""); setFilter("all");
    toast(`New ${s.itemName} added — fill in the details.`);
  };
  const update = (next) => {
    if ("slug" in next && next.slug) next = { ...next, slug: uniqueSlug(next.slug, sel) };
    setItems(items.map((x, i) => (i === sel ? next : x)));
  };
  const move = (i, d) => { const j = i + d; if (j < 0 || j >= items.length) return; const n = [...items];[n[i], n[j]] = [n[j], n[i]]; setItems(n); if (sel === i) setSel(j); else if (sel === j) setSel(i); };
  const duplicate = () => {
    const copy = JSON.parse(JSON.stringify(current)); copy.status = "draft";
    if (copy[s.titleKey]) copy[s.titleKey] += " (copy)";
    if ("slug" in copy) copy.slug = uniqueSlug(`${copy.slug || slugify(copy[s.titleKey])}-copy`);
    const n = [...items]; n.splice(sel + 1, 0, copy); setItems(n); setSel(sel + 1); toast("Duplicated as a draft.");
  };
  const remove = async () => {
    if (!(await confirm({ title: `Delete this ${s.itemName}?`, body: `“${titleOf(s, current)}” will be removed from the working copy. You can still bring it back with “Discard changes” until you save the draft.`, action: "Delete" }))) return;
    setItems(items.filter((_, i) => i !== sel)); setSel(-1); toast(`${titleOf(s, current)} deleted.`);
  };
  const toggleStatus = () => update({ ...current, status: current.status === "draft" ? "published" : "draft" });

  return <div className={`list-layout ${current ? "has-sel" : ""}`}>
    <aside className="list-pane">
      <div className="list-tools">
        <div className="search"><Search size={15} /><input placeholder={`Search ${s.label.toLowerCase()}…`} value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" /></div>
        <button className="btn primary" onClick={add}><Plus size={16} /> Add {s.itemName}</button>
      </div>
      <div className="chips-row" role="tablist">
        {[["all", `All (${items.length})`], ["published", `Published (${items.length - drafts})`], ["draft", `Drafts (${drafts})`]].map(([k, l]) =>
          <button key={k} role="tab" aria-selected={filter === k} className={filter === k ? "on" : ""} onClick={() => setFilter(k)}>{l}</button>)}
      </div>
      <ul className="rows">
        {rows.map(({ it, i }) => {
          const thumb = s.thumb?.(it);
          return <li key={i}><div className={`row ${sel === i ? "sel" : ""}`}>
            <button className="row-main" onClick={() => setSel(i)}>
              {s.thumb ? <span className="row-thumb">{thumb ? <img src={imgSrc(thumb)} alt="" /> : <em>{String(i + 1).padStart(2, "0")}</em>}</span> : <span className="row-num">{String(i + 1).padStart(2, "0")}</span>}
              <span className="row-text"><b>{titleOf(s, it)}</b><small>{String(it[s.subKey] || "").slice(0, 70) || "—"}</small></span>
              {it.status === "draft" && <span className="badge draft">Draft</span>}
            </button>
            <span className="row-move"><button aria-label="Move up" disabled={i === 0 || !!q || filter !== "all"} onClick={() => move(i, -1)}><ArrowUp size={13} /></button><button aria-label="Move down" disabled={i === items.length - 1 || !!q || filter !== "all"} onClick={() => move(i, 1)}><ArrowDown size={13} /></button></span>
          </div></li>;
        })}
      </ul>
      {!rows.length && <div className="empty"><p>{items.length ? "Nothing matches your filter." : `No ${s.label.toLowerCase()} yet.`}</p>{!items.length && <button className="btn primary" onClick={add}><Plus size={16} /> Add the first one</button>}</div>}
    </aside>

    <section className="detail-pane">
      {current ? <>
        <div className="detail-head">
          <button className="btn small back-btn" onClick={() => setSel(-1)}><ArrowLeft size={15} /> All {s.label.toLowerCase()}</button>
          <div className="detail-title"><h3>{titleOf(s, current)}</h3><span className={`badge ${current.status === "draft" ? "draft" : "pub"}`}>{current.status === "draft" ? "Draft — hidden" : "Published"}</span></div>
          <div className="detail-actions">
            <button className="btn small" onClick={toggleStatus}>{current.status === "draft" ? <><Eye size={14} /> Publish item</> : <><EyeOff size={14} /> Move to draft</>}</button>
            <button className="btn small" onClick={duplicate}><Copy size={14} /> Duplicate</button>
            <button className="btn small danger-o" onClick={remove}><Trash2 size={14} /> Delete</button>
          </div>
        </div>
        <FieldGrid key={sel} fields={s.fields} value={current} onChange={update} api={api} idPrefix={`${s.key}-${sel}`} />
      </> : <div className="empty big"><p>Select an item to edit it, or add a new {s.itemName}.</p></div>}
    </section>
  </div>;
}
