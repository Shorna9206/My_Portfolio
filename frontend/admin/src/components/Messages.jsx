import { useEffect, useState } from "react";
import { Archive, Inbox, Mail, MailCheck, MailOpen, Reply, Trash2 } from "lucide-react";

export default function Messages({ api, confirm, toast, onCount }) {
  const [list, setList] = useState(null); const [filter, setFilter] = useState("inbox"); const [error, setError] = useState("");
  useEffect(() => { api.messages().then((r) => setList(r.messages || [])).catch((e) => { setError(e.message); setList([]); }); }, [api]);
  useEffect(() => { if (list) onCount(list.filter((m) => (m.status || "unread") === "unread").length); }, [list, onCount]);
  const st = (m) => m.status || "unread";
  const setStatus = async (m, status) => { try { await api.setMessage(m.id, status); setList(list.map((x) => (x.id === m.id ? { ...x, status } : x))); } catch (e) { toast(e.message, "error"); } };
  const del = async (m) => { if (!(await confirm({ title: "Delete this message?", body: "This permanently removes the message from your inbox.", action: "Delete" }))) return; try { await api.deleteMessage(m.id); setList(list.filter((x) => x.id !== m.id)); toast("Message deleted."); } catch (e) { toast(e.message, "error"); } };
  if (!list) return <div className="card pad">Loading messages…</div>;
  const shown = list.filter((m) => (filter === "inbox" ? st(m) !== "archived" : filter === "unread" ? st(m) === "unread" : st(m) === "archived"));
  const unread = list.filter((m) => st(m) === "unread").length;
  return <div>
    <div className="chips-row">{[["inbox", `Inbox (${list.filter((m) => st(m) !== "archived").length})`], ["unread", `Unread (${unread})`], ["archived", "Archived"]].map(([k, l]) => <button key={k} className={filter === k ? "on" : ""} onClick={() => setFilter(k)}>{l}</button>)}</div>
    {error && <div className="notice error">{error}</div>}
    {shown.length ? <div className="msg-list">{shown.map((m) => <article className={`card msg ${st(m)}`} key={m.id}>
      <div className="msg-top"><div><b>{m.name || "Visitor"}</b><a href={`mailto:${m.email}`}>{m.email}</a></div><div className="msg-meta">{st(m) === "unread" && <span className="badge pub">New</span>}<time>{m.createdAt ? new Date(m.createdAt).toLocaleString() : ""}</time></div></div>
      <h4>{m.subject || "No subject"}</h4><p>{m.message}</p>
      <div className="detail-actions">
        <a className="btn small primary" href={`mailto:${m.email}?subject=Re: ${encodeURIComponent(m.subject || "")}`}><Reply size={14} /> Reply</a>
        <button className="btn small" onClick={() => setStatus(m, st(m) === "unread" ? "read" : "unread")}>{st(m) === "unread" ? <><MailCheck size={14} /> Mark read</> : <><MailOpen size={14} /> Mark unread</>}</button>
        <button className="btn small" onClick={() => setStatus(m, st(m) === "archived" ? "read" : "archived")}><Archive size={14} /> {st(m) === "archived" ? "Unarchive" : "Archive"}</button>
        <button className="btn small danger-o" onClick={() => del(m)}><Trash2 size={14} /> Delete</button>
      </div></article>)}</div>
      : <div className="card empty big"><Inbox size={30} /><p>{filter === "archived" ? "No archived messages." : "No messages here yet. Enquiries from your contact form will appear in this inbox."}</p></div>}
  </div>;
}
