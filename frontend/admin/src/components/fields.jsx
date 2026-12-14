import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ImagePlus, Link2, Loader2, Plus, Trash2, UploadCloud, X } from "lucide-react";
import { slugify } from "../data/normalize";
import { imgSrc } from "../api";

export function Field({ label, hint, wide, children, htmlFor }) {
  return <div className={`field ${wide ? "wide" : ""}`}>
    <label htmlFor={htmlFor}>{label}</label>
    {children}
    {hint && <p className="hint">{hint}</p>}
  </div>;
}

export const TextInput = ({ value, onChange, id, ...rest }) => <input id={id} value={value ?? ""} onChange={(e) => onChange(e.target.value)} {...rest} />;
export const LongText = ({ value, onChange, id }) => {
  const v = value ?? "";
  return <textarea id={id} rows={Math.min(10, Math.max(3, Math.ceil(v.length / 70) + 1))} value={v} onChange={(e) => onChange(e.target.value)} />;
};

export function Toggle({ checked, onChange, label }) {
  return <button type="button" role="switch" aria-checked={checked} className={`switch ${checked ? "on" : ""}`} onClick={() => onChange(!checked)}><i /><span>{label ?? (checked ? "Yes" : "No")}</span></button>;
}

export function StatusPicker({ value, onChange }) {
  return <div className="seg" role="radiogroup" aria-label="Visibility">
    {[["published", "Published"], ["draft", "Draft (hidden)"]].map(([v, l]) =>
      <button type="button" key={v} role="radio" aria-checked={value === v} className={value === v ? `on ${v}` : ""} onClick={() => onChange(v)}>{l}</button>)}
  </div>;
}

export function TagsInput({ value = [], onChange, placeholder = "Type and press Enter" }) {
  const [text, setText] = useState("");
  const add = (raw) => {
    const parts = raw.split(/[,\n]/).map((s) => s.trim()).filter(Boolean).filter((s) => !value.includes(s));
    if (parts.length) onChange([...value, ...parts]);
    setText("");
  };
  return <div className="tags-input" onClick={(e) => e.currentTarget.querySelector("input")?.focus()}>
    {value.map((t, i) => <span className="chip" key={`${t}-${i}`}>{t}<button type="button" aria-label={`Remove ${t}`} onClick={() => onChange(value.filter((_, j) => j !== i))}><X size={12} /></button></span>)}
    <input value={text} placeholder={value.length ? "" : placeholder} onChange={(e) => setText(e.target.value)}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); add(text); } else if (e.key === "Backspace" && !text && value.length) onChange(value.slice(0, -1)); }}
      onBlur={() => text.trim() && add(text)} onPaste={(e) => { const t = e.clipboardData.getData("text"); if (/[,\n]/.test(t)) { e.preventDefault(); add(t); } }} />
  </div>;
}

export function LinesInput({ value = [], onChange }) {
  return <div className="lines">
    {value.map((l, i) => <div className="line-row" key={i}>
      <input value={l} onChange={(e) => onChange(value.map((x, j) => (j === i ? e.target.value : x)))} />
      <button type="button" className="icon-btn danger" aria-label="Remove line" onClick={() => onChange(value.filter((_, j) => j !== i))}><Trash2 size={15} /></button>
    </div>)}
    <button type="button" className="btn-add" onClick={() => onChange([...value, ""])}><Plus size={15} /> Add line</button>
  </div>;
}

export const SlugInput = ({ value, onChange, id }) => <input id={id} value={value ?? ""} onChange={(e) => onChange(slugify(e.target.value))} spellCheck={false} />;

/* ---------- image upload ---------- */
async function uploadMany(files, api, onProgress) {
  const urls = [];
  const list = [...files].filter((f) => f.type.startsWith("image/"));
  if (!list.length) throw new Error("Please choose image files (JPG, PNG, WEBP…).");
  for (let i = 0; i < list.length; i++) {
    if (list[i].size > 10 * 1024 * 1024) throw new Error(`“${list[i].name}” is larger than 10 MB.`);
    onProgress(`Uploading ${i + 1} of ${list.length}…`);
    urls.push(await api.upload(list[i]));
  }
  return urls;
}

function useUploader(api) {
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const run = async (files) => {
    setError("");
    try { return await uploadMany(files, api, setBusy); }
    catch (e) { setError(e.message || "Upload failed."); return []; }
    finally { setBusy(""); }
  };
  return { busy, error, run, setError };
}

function UrlAdder({ onAdd, placeholder = "https://…/image.jpg" }) {
  const [open, setOpen] = useState(false); const [url, setUrl] = useState("");
  if (!open) return <button type="button" className="link-btn" onClick={() => setOpen(true)}><Link2 size={14} /> Use an image link</button>;
  const submit = () => { if (url.trim()) { onAdd(url.trim()); setUrl(""); setOpen(false); } };
  return <div className="url-adder"><input autoFocus value={url} placeholder={placeholder} onChange={(e) => setUrl(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), submit())} />
    <button type="button" className="btn small primary" onClick={submit}>Add</button><button type="button" className="btn small" onClick={() => setOpen(false)}>Cancel</button></div>;
}

export function ImageField({ value, onChange, api }) {
  const input = useRef(null); const [drag, setDrag] = useState(false);
  const up = useUploader(api);
  const handle = async (files) => { const [u] = await up.run(files); if (u) onChange(u); };
  return <div className="img-field">
    <div className={`drop single ${drag ? "drag" : ""} ${value ? "has" : ""}`}
      onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
      onDrop={(e) => { e.preventDefault(); setDrag(false); handle(e.dataTransfer.files); }}>
      {value ? <img src={imgSrc(value)} alt="" /> : <div className="drop-empty"><UploadCloud size={26} /><b>Drop an image here</b><span>or use the button below</span></div>}
      {up.busy && <div className="drop-busy"><Loader2 className="spin" size={20} /> {up.busy}</div>}
    </div>
    <div className="img-actions">
      <input ref={input} type="file" accept="image/*" hidden onChange={(e) => { handle(e.target.files); e.target.value = ""; }} />
      <button type="button" className="btn small" onClick={() => input.current?.click()} disabled={!!up.busy}><ImagePlus size={15} /> {value ? "Replace" : "Upload"}</button>
      {value && <button type="button" className="btn small danger-o" onClick={() => onChange("")}><Trash2 size={14} /> Remove</button>}
      <UrlAdder onAdd={onChange} />
    </div>
    {up.error && <p className="error-text">{up.error}</p>}
  </div>;
}

export function GalleryField({ value = [], onChange, api }) {
  const input = useRef(null); const [drag, setDrag] = useState(false);
  const up = useUploader(api);
  const add = (urls) => urls.length && onChange([...value, ...urls]);
  const handle = async (files) => add(await up.run(files));
  const move = (i, d) => { const j = i + d; if (j < 0 || j >= value.length) return; const n = [...value];[n[i], n[j]] = [n[j], n[i]]; onChange(n); };
  return <div className="img-field">
    <div className={`gallery-grid ${drag ? "drag" : ""}`}
      onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
      onDrop={(e) => { e.preventDefault(); setDrag(false); handle(e.dataTransfer.files); }}>
      {value.map((src, i) => <figure className="thumb" key={`${src.slice(0, 60)}-${i}`}>
        <img src={imgSrc(src)} alt="" />
        {i === 0 && <span className="cover-badge">Cover</span>}
        <div className="thumb-bar">
          <button type="button" aria-label="Move earlier" disabled={i === 0} onClick={() => move(i, -1)}><ArrowLeft size={14} /></button>
          <button type="button" aria-label="Move later" disabled={i === value.length - 1} onClick={() => move(i, 1)}><ArrowRight size={14} /></button>
          <button type="button" aria-label="Remove image" className="del" onClick={() => onChange(value.filter((_, j) => j !== i))}><Trash2 size={14} /></button>
        </div>
      </figure>)}
      <button type="button" className="thumb add" onClick={() => input.current?.click()} disabled={!!up.busy}>
        {up.busy ? <><Loader2 className="spin" size={20} /><span>{up.busy}</span></> : <><ImagePlus size={22} /><span>Add images</span><small>or drop files</small></>}
      </button>
    </div>
    <input ref={input} type="file" accept="image/*" multiple hidden onChange={(e) => { handle(e.target.files); e.target.value = ""; }} />
    <div className="img-actions"><span className="muted small-t">{value.length} image{value.length === 1 ? "" : "s"} · up to 10 MB each · select several at once</span><UrlAdder onAdd={(u) => add([u])} /></div>
    {up.error && <p className="error-text">{up.error}</p>}
  </div>;
}

export function FieldRenderer({ f, value, onChange, api, idPrefix = "f" }) {
  const id = `${idPrefix}-${f.key}`;
  let control;
  switch (f.type) {
    case "longtext": control = <LongText id={id} value={value} onChange={onChange} />; break;
    case "tags": control = <TagsInput value={value} onChange={onChange} />; break;
    case "lines": control = <LinesInput value={value} onChange={onChange} />; break;
    case "image": control = <ImageField value={value} onChange={onChange} api={api} />; break;
    case "gallery": control = <GalleryField value={value} onChange={onChange} api={api} />; break;
    case "toggle": control = <Toggle checked={!!value} onChange={onChange} label={value ? "Yes" : "No"} />; break;
    case "status": control = <StatusPicker value={value} onChange={onChange} />; break;
    case "slug": control = <SlugInput id={id} value={value} onChange={onChange} />; break;
    default: control = <TextInput id={id} value={value} onChange={onChange} />;
  }
  const wide = f.wide || ["tags", "lines", "gallery", "status"].includes(f.type);
  return <Field label={f.label} hint={f.hint} wide={wide} htmlFor={id}>{control}</Field>;
}

export function FieldGrid({ fields, value, onChange, api, idPrefix }) {
  const setField = (key, v) => {
    const next = { ...value, [key]: v };
    for (const f of fields) if (f.type === "slug" && f.from === key && (!value[f.key] || value[f.key] === slugify(value[f.from]))) next[f.key] = slugify(v);
    onChange(next);
  };
  return <div className="field-grid">{fields.map((f) => <FieldRenderer key={f.key} f={f} value={value[f.key]} onChange={(v) => setField(f.key, v)} api={api} idPrefix={idPrefix} />)}</div>;
}
