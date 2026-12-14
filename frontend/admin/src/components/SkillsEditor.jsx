import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { TagsInput } from "./fields";

export default function SkillsEditor({ groups, setGroups, confirm }) {
  const set = (i, patch) => setGroups(groups.map((g, j) => (j === i ? { ...g, ...patch } : g)));
  const move = (i, d) => { const j = i + d; if (j < 0 || j >= groups.length) return; const n = [...groups];[n[i], n[j]] = [n[j], n[i]]; setGroups(n); };
  const del = async (i) => { if (await confirm({ title: "Delete this skill group?", body: `“${groups[i].name || "Untitled"}” and its skills will be removed.`, action: "Delete" })) setGroups(groups.filter((_, j) => j !== i)); };
  return <div className="skills-editor">
    {groups.map((g, i) => <div className="card skill-card" key={i}>
      <div className="skill-head">
        <input className="skill-name" value={g.name} placeholder="Category name (e.g. Languages)" onChange={(e) => set(i, { name: e.target.value })} aria-label="Category name" />
        <div className="detail-actions">
          <button className="icon-btn" aria-label="Move up" disabled={i === 0} onClick={() => move(i, -1)}><ArrowUp size={15} /></button>
          <button className="icon-btn" aria-label="Move down" disabled={i === groups.length - 1} onClick={() => move(i, 1)}><ArrowDown size={15} /></button>
          <button className="icon-btn danger" aria-label="Delete group" onClick={() => del(i)}><Trash2 size={15} /></button>
        </div>
      </div>
      <TagsInput value={g.items} onChange={(items) => set(i, { items })} placeholder="Add a skill and press Enter" />
    </div>)}
    <button className="btn primary" onClick={() => setGroups([...groups, { name: "", items: [] }])}><Plus size={16} /> Add skill group</button>
  </div>;
}
