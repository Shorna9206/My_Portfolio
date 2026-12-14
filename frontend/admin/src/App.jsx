import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { AlertTriangle, CheckCircle2, ExternalLink, Inbox, LayoutDashboard, LogOut, Menu, Moon, RotateCcw, Save, Send, Sun, X, XCircle } from "lucide-react";
import { auth, configured } from "./firebase";
import { DEMO, makeApi, parseLoaded } from "./api";
import { SECTIONS, GROUPS, sectionByKey, countOf } from "./schema";
import { defaultContent } from "./data/defaults";
import Login from "./components/Login";
import Messages from "./components/Messages";
import ListEditor from "./components/ListEditor";
import SkillsEditor from "./components/SkillsEditor";
import { FieldGrid } from "./components/fields";

const SITE_URL = import.meta.env.VITE_PUBLIC_SITE_URL || "http://localhost:5173";
const stamp = (c) => JSON.stringify(c);

export default function App() {
  const [user, setUser] = useState(DEMO ? { email: "demo@local", getIdToken: async () => "" } : null);
  const [ready, setReady] = useState(DEMO || !configured);
  const [authorized, setAuthorized] = useState(DEMO);
  const [authError, setAuthError] = useState("");
  useEffect(() => {
    if (DEMO || !configured) return;
    return onAuthStateChanged(auth, async (u) => {
      setUser(u); setAuthorized(false); setReady(true);
      if (!u) return;
      try {
        const t = await u.getIdTokenResult(true);
        if (t.claims.admin !== true) { setAuthError("This account is not authorised as an administrator. Ask the project owner to grant the admin claim."); await signOut(auth); return; }
        setAuthorized(true); setAuthError("");
      } catch (e) { setAuthError(e.message || "Could not verify admin permissions."); await signOut(auth); }
    });
  }, []);
  if (!configured && !DEMO) return <div className="center-screen"><div className="card pad narrow"><div className="brand-mark">RS</div><h2>Connect Firebase first</h2><p className="muted">Add the Firebase web-app values and <code>VITE_API_URL</code> to <code>frontend/admin/.env</code> (see README.md), then restart.</p></div></div>;
  if (!ready) return <div className="center-screen"><div className="spinner" /> Verifying session…</div>;
  if (!user || !authorized) return <Login initialError={authError} />;
  return <Studio user={user} />;
}

function Studio({ user }) {
  const api = useMemo(() => makeApi(user), [user]);
  const [active, setActive] = useState("overview");
  const [content, setContent] = useState(null);
  const [savedJSON, setSavedJSON] = useState("");
  const [publishedJSON, setPublishedJSON] = useState("");
  const [published, setPublished] = useState(null);
  const [meta, setMeta] = useState({ never: false, draftAt: null, liveAt: null });
  const [loadError, setLoadError] = useState("");
  const [busy, setBusy] = useState("");
  const [toasts, setToasts] = useState([]);
  const [dialog, setDialog] = useState(null);
  const [nav, setNav] = useState(false);
  const [unread, setUnread] = useState(0);
  const [health, setHealth] = useState(null);
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem("admin-theme") || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"); } catch { return "dark"; } });
  useEffect(() => { document.documentElement.dataset.theme = theme; try { localStorage.setItem("admin-theme", theme); } catch {} }, [theme]);

  const toast = useCallback((text, type = "ok") => {
    const id = Math.random(); setToasts((t) => [...t, { id, text, type }]); setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), type === "error" ? 6500 : 3200);
  }, []);
  const confirm = useCallback((opts) => new Promise((resolve) => setDialog({ ...opts, resolve })), []);
  const closeDialog = (v) => { dialog?.resolve(v); setDialog(null); };

  const load = useCallback(async () => {
    setLoadError("");
    try {
      const { published: pub, draft, base, never } = parseLoaded(await api.load());
      setContent(base); setSavedJSON(stamp(base)); setPublished(pub); setPublishedJSON(pub ? stamp(pub) : "");
      setMeta({ never, draft: !!draft });
    } catch (e) { setLoadError(e.message || "Could not load content."); }
  }, [api]);
  useEffect(() => { load(); api.health().then(setHealth).catch(() => setHealth({ status: "unreachable" })); api.messages().then((r) => setUnread((r.messages || []).filter((m) => (m.status || "unread") === "unread").length)).catch(() => {}); }, [api, load]);

  const cur = content ? stamp(content) : "";
  const dirty = !!content && cur !== savedJSON;
  const unpublished = !!content && cur !== publishedJSON;
  const changedSections = useMemo(() => {
    if (!content) return [];
    return SECTIONS.filter((s) => (s.kind === "root" ? s.keys : [s.key]).some((k) => JSON.stringify(content[k]) !== JSON.stringify(published?.[k]))).map((s) => s.label);
  }, [content, published]);

  const saveDraft = useCallback(async () => {
    if (!content || busy) return;
    setBusy("draft");
    try { await api.saveDraft(content); setSavedJSON(stamp(content)); setMeta((m) => ({ ...m, draft: true })); toast("Draft saved privately. Visitors can't see it yet."); }
    catch (e) { toast(`Draft not saved: ${e.message}`, "error"); } finally { setBusy(""); }
  }, [api, content, busy, toast]);

  const publish = async () => {
    const list = changedSections.length ? changedSections.join(", ") : "no content changes";
    if (!(await confirm({ title: "Publish to the live website?", body: `Changed: ${list}. Items marked “Draft” stay hidden from visitors.`, action: "Publish now", tone: "primary" }))) return;
    setBusy("publish");
    try { const r = await api.publish(content); setSavedJSON(cur); setPublishedJSON(cur); setPublished(JSON.parse(cur)); setMeta({ never: false, draft: false, liveAt: r?.updatedAt }); toast("Published — your website is updated."); }
    catch (e) { toast(`Publish failed: ${e.message}`, "error"); } finally { setBusy(""); }
  };

  const discard = async () => {
    if (dirty) {
      if (!(await confirm({ title: "Undo unsaved changes?", body: "Your working copy goes back to the last saved draft.", action: "Undo changes" }))) return;
      setContent(JSON.parse(savedJSON)); toast("Unsaved changes undone.");
    } else {
      if (!(await confirm({ title: "Discard the draft?", body: "The private draft is deleted and the editor goes back to what is live on the website.", action: "Discard draft" }))) return;
      try { await api.discardDraft(); setContent(published || defaultContent); setSavedJSON(publishedJSON); setMeta((m) => ({ ...m, draft: false })); toast("Draft discarded."); } catch (e) { toast(e.message, "error"); }
    }
  };

  useEffect(() => {
    const onKey = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") { e.preventDefault(); saveDraft(); } };
    const onLeave = (e) => { if (dirty) { e.preventDefault(); e.returnValue = ""; } };
    window.addEventListener("keydown", onKey); window.addEventListener("beforeunload", onLeave);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("beforeunload", onLeave); };
  }, [saveDraft, dirty]);

  const go = (k) => { setActive(k); setNav(false); window.scrollTo({ top: 0 }); };
  const set = (key, v) => setContent((c) => ({ ...c, [key]: v }));
  const section = sectionByKey(active);
  const title = active === "overview" ? "Overview" : active === "messages" ? "Messages" : section?.label;
  const desc = active === "overview" ? "Your portfolio at a glance." : active === "messages" ? "Enquiries sent through your contact form." : section?.description;

  if (loadError) {
    const net = loadError.startsWith("NETWORK:");
    return <div className="center-screen"><div className="card pad narrow"><AlertTriangle />
      <h2>{net ? "Backend API is not running" : "Could not load your content"}</h2>
      {net ? <>
        <p className="muted">The admin panel could not reach the API at <code>{loadError.slice(8)}</code>. Start the backend, then press “Try again”:</p>
        <pre className="cmd">{"cd backend\nnpm install\nnpm run dev"}</pre>
        <p className="muted small-t">The backend needs <code>backend/.env</code> with your Firebase service account (see README). If the API is deployed, check that <code>VITE_API_URL</code> in <code>frontend/admin/.env</code> points to it and that <code>CLIENT_ORIGINS</code> includes this admin address.</p>
      </> : <>
        <p className="muted">{loadError}</p>
        {/not configured/i.test(loadError) && <p className="muted small-t">The backend is running but has no Firebase key. Download a service-account key from Firebase Console → Project settings → Service accounts → Generate new private key, save it as <code>backend/serviceAccountKey.json</code>, then restart the backend (<code>npm run dev</code>).</p>}
      </>}
      <button className="btn primary" onClick={load}>Try again</button><button className="btn" onClick={() => signOut(auth)}>Sign out</button></div></div>;
  }
  if (!content) return <div className="center-screen"><div className="spinner" /> Loading your portfolio…</div>;

  const state = dirty ? ["dirty", "Unsaved changes"] : unpublished ? ["draft", meta.never ? "Not published yet" : "Draft saved · not live"] : ["live", "Live · up to date"];

  return <div className="shell">
    <aside className={`sidebar ${nav ? "open" : ""}`}>
      <div className="side-top"><div className="brand"><span className="brand-mark">RS</span><span><b>Portfolio studio</b><small>Content manager</small></span></div><button className="icon-btn only-mobile" aria-label="Close menu" onClick={() => setNav(false)}><X size={18} /></button></div>
      <nav>
        <button className={`nav-item ${active === "overview" ? "active" : ""}`} onClick={() => go("overview")}><LayoutDashboard size={17} /> Overview</button>
        {GROUPS.map((g) => <div key={g}><div className="side-label">{g}</div>
          {SECTIONS.filter((s) => s.group === g).map((s) => { const Icon = s.icon; const c = countOf(content, s); return <button key={s.key} className={`nav-item ${active === s.key ? "active" : ""}`} onClick={() => go(s.key)}><Icon size={17} /><span>{s.label}</span>{c && <em>{c.total}</em>}</button>; })}</div>)}
        <div className="side-label">Inbox</div>
        <button className={`nav-item ${active === "messages" ? "active" : ""}`} onClick={() => go("messages")}><Inbox size={17} /><span>Messages</span>{unread > 0 && <em className="hot">{unread}</em>}</button>
      </nav>
      <div className="side-bottom"><div className="user"><span className="avatar">{(user.email || "A")[0].toUpperCase()}</span><span><b>{user.email}</b><small>{DEMO ? "Demo mode" : "Administrator"}</small></span></div>
        {!DEMO && <button className="nav-item" onClick={() => signOut(auth)}><LogOut size={17} /> Sign out</button>}</div>
    </aside>
    {nav && <div className="scrim" onClick={() => setNav(false)} />}

    <div className="main">
      <header className="topbar">
        <button className="icon-btn only-mobile" aria-label="Open menu" onClick={() => setNav(true)}><Menu size={18} /></button>
        <div className="top-title"><h1>{title}</h1><span className={`state ${state[0]}`}><i />{state[1]}</span></div>
        <div className="top-actions">
          <button className="icon-btn" aria-label="Toggle theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}</button>
          <a className="btn small hide-sm" href={SITE_URL} target="_blank" rel="noreferrer"><ExternalLink size={14} /> View site</a>
          {(dirty || meta.draft) && <button className="btn small hide-sm" onClick={discard} disabled={!!busy}><RotateCcw size={14} /> {dirty ? "Undo" : "Discard draft"}</button>}
          <button className="btn small" onClick={saveDraft} disabled={!dirty || !!busy}><Save size={14} /> <span className="hide-xs">{busy === "draft" ? "Saving…" : "Save draft"}</span></button>
          <button className="btn small primary" onClick={publish} disabled={(!unpublished && !meta.never) || !!busy}><Send size={14} /> {busy === "publish" ? "Publishing…" : "Publish"}</button>
        </div>
      </header>

      <main className="content">
        <p className="page-desc">{desc}</p>
        {active === "overview" && <Overview content={content} published={published} changed={changedSections} state={state} unread={unread} health={health} go={go} never={meta.never} />}
        {active === "messages" && <Messages api={api} confirm={confirm} toast={toast} onCount={setUnread} />}
        {section?.kind === "form" && <div className="card pad"><FieldGrid fields={section.fields} value={content[section.key] || {}} onChange={(v) => set(section.key, v)} api={api} idPrefix={section.key} /></div>}
        {section?.kind === "root" && <div className="card pad"><FieldGrid fields={section.fields} value={Object.fromEntries(section.keys.map((k) => [k, content[k]]))} onChange={(v) => section.keys.forEach((k) => set(k, v[k]))} api={api} idPrefix={section.key} /></div>}
        {section?.kind === "skills" && <SkillsEditor groups={content.skills} setGroups={(g) => set("skills", g)} confirm={confirm} />}
        {section?.kind === "list" && <ListEditor key={section.key} section={section} items={content[section.key] || []} setItems={(v) => set(section.key, v)} api={api} confirm={confirm} toast={toast} />}
      </main>
    </div>

    <div className="toasts" aria-live="polite">{toasts.map((t) => <div key={t.id} className={`toast ${t.type}`}>{t.type === "error" ? <XCircle size={16} /> : <CheckCircle2 size={16} />}{t.text}</div>)}</div>
    {dialog && <div className="modal-wrap" onClick={() => closeDialog(false)}><div className="modal" role="alertdialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
      <h3>{dialog.title}</h3><p>{dialog.body}</p>
      <div className="modal-actions"><button className="btn" autoFocus onClick={() => closeDialog(false)}>Cancel</button><button className={`btn ${dialog.tone === "primary" ? "primary" : "danger"}`} onClick={() => closeDialog(true)}>{dialog.action || "Confirm"}</button></div>
    </div></div>}
  </div>;
}

function Overview({ content, published, changed, state, unread, health, go, never }) {
  const lists = SECTIONS.filter((s) => s.kind === "list" || s.kind === "skills");
  const checks = health ? [
    ["API server", health.status === "ok" || health.status === "demo"],
    ["Firebase database", health.firebase === "configured" || health.firebase === "demo"],
    ["Image uploads (Cloudinary)", health.cloudinary === "configured" || health.cloudinary === "demo"],
  ] : [];
  return <div className="overview">
    <div className={`card pad status-card ${state[0]}`}>
      <div><span className="eyebrow">Publishing status</span><h2>{state[1]}</h2>
        <p className="muted">{never ? "Nothing has been published from the admin yet — your site is showing its built-in default content. Press Publish to take control." : changed.length ? <>Waiting to go live: <b>{changed.join(", ")}</b>.</> : "Everything you edited is live on the website."}</p></div>
      <ol className="how"><li><b>Edit</b> any section</li><li><b>Save draft</b> (private)</li><li><b>Publish</b> when ready</li></ol>
    </div>
    <div className="tiles">
      {lists.map((s) => { const c = countOf(content, s); const Icon = s.icon; return <button key={s.key} className="card tile" onClick={() => go(s.key)}><Icon size={18} /><strong>{c.total}</strong><span>{s.label}</span>{c.drafts > 0 && <small className="badge draft">{c.drafts} draft{c.drafts > 1 ? "s" : ""}</small>}</button>; })}
      <button className="card tile" onClick={() => go("messages")}><Inbox size={18} /><strong>{unread}</strong><span>Unread messages</span></button>
    </div>
    {checks.length > 0 && <div className="card pad"><h3>Setup health</h3><ul className="checks">{checks.map(([l, ok]) => <li key={l} className={ok ? "ok" : "bad"}>{ok ? <CheckCircle2 size={16} /> : <XCircle size={16} />}{l}<small>{ok ? "Connected" : "Not configured — see README"}</small></li>)}</ul></div>}
  </div>;
}
