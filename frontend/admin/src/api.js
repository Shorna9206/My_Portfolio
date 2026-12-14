import { defaultContent } from "./data/defaults";
import { normalizeContent } from "./data/normalize";

export const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");
// Demo mode only exists in `npm run dev` builds. It stores everything in this browser (no Firebase, no server).
export const DEMO = import.meta.env.DEV && import.meta.env.VITE_DEMO_MODE === "true";

async function request(path, options = {}, user) {
  const token = user ? await user.getIdToken() : "";
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(options.headers || {}) },
    });
  } catch {
    throw new Error(`NETWORK:${API_URL}`);
  }
  const payload = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(payload.error || `Request failed (${res.status})`);
  return payload;
}

/* ---------- demo store ---------- */
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const demoMessages = () => read("demo.messages", [
  { id: "m1", name: "Dr. A. Rahman", email: "a.rahman@example.edu", subject: "Collaboration on image analysis", message: "Hello, I came across your publications and would love to discuss a possible collaboration.", status: "unread", createdAt: new Date().toISOString() },
  { id: "m2", name: "Tasnim Akter", email: "tasnim@example.com", subject: "Web project enquiry", message: "Hi! Are you available for a small freelance web project next month?", status: "read", createdAt: new Date(Date.now() - 864e5 * 3).toISOString() },
]);

export function makeApi(user) {
  if (DEMO) {
    return {
      health: async () => ({ status: "demo", firebase: "demo", cloudinary: "demo" }),
      load: async () => ({ content: read("demo.content", null), draft: read("demo.draft", null), updatedAt: read("demo.updatedAt", null), draftUpdatedAt: read("demo.draftUpdatedAt", null) }),
      saveDraft: async (c) => { write("demo.draft", c); write("demo.draftUpdatedAt", new Date().toISOString()); },
      discardDraft: async () => { localStorage.removeItem("demo.draft"); localStorage.removeItem("demo.draftUpdatedAt"); },
      publish: async (c) => { write("demo.content", c); write("demo.updatedAt", new Date().toISOString()); localStorage.removeItem("demo.draft"); localStorage.removeItem("demo.draftUpdatedAt"); return { updatedAt: new Date().toISOString() }; },
      messages: async () => ({ messages: demoMessages() }),
      setMessage: async (id, status) => write("demo.messages", demoMessages().map((m) => (m.id === id ? { ...m, status } : m))),
      deleteMessage: async (id) => write("demo.messages", demoMessages().filter((m) => m.id !== id)),
      upload: async (file) => downscale(file),
    };
  }
  return {
    health: () => request("/api/health"),
    load: () => request("/api/portfolio/admin", {}, user),
    saveDraft: (draft) => request("/api/portfolio/draft", { method: "PUT", body: JSON.stringify({ draft }) }, user),
    discardDraft: () => request("/api/portfolio/draft", { method: "DELETE" }, user),
    publish: (content) => request("/api/portfolio", { method: "PUT", body: JSON.stringify({ content }) }, user),
    messages: () => request("/api/messages", {}, user),
    setMessage: (id, status) => request(`/api/messages/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }, user),
    deleteMessage: (id) => request(`/api/messages/${id}`, { method: "DELETE" }, user),
    upload: (file) => cloudinaryUpload(file, user),
  };
}

export function parseLoaded(data) {
  const published = data.content ? normalizeContent(data.content, defaultContent) : null;
  const draft = data.draft ? normalizeContent(data.draft, defaultContent) : null;
  return { published, draft, base: draft || published || defaultContent, never: !published };
}

async function cloudinaryUpload(file, user) {
  const token = await user.getIdToken();
  const sigRes = await fetch(`${API_URL}/api/media/signature`, { method: "POST", headers: { Authorization: `Bearer ${token}` } });
  const sig = await sigRes.json().catch(() => ({}));
  if (!sigRes.ok) throw new Error(sig.error || "Could not authorise the upload.");
  const body = new FormData();
  body.append("file", file); body.append("api_key", sig.apiKey); body.append("timestamp", String(sig.timestamp));
  body.append("folder", sig.folder); body.append("signature", sig.signature);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${sig.cloudName}/image/upload`, { method: "POST", body });
  const out = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(out.error?.message || "Cloudinary upload failed.");
  // Serve an optimised, size-limited version (auto format + quality).
  return String(out.secure_url).replace("/upload/", "/upload/f_auto,q_auto,w_1800,c_limit/");
}

function downscale(file) {
  return new Promise((resolve, reject) => {
    const img = new Image(); const url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, 900 / Math.max(img.width, img.height));
      const c = document.createElement("canvas"); c.width = img.width * k; c.height = img.height * k;
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      resolve(c.toDataURL("image/jpeg", 0.8));
    };
    img.onerror = () => reject(new Error("Could not read that image."));
    img.src = url;
  });
}

// Bundled default images live on the public site (e.g. /assets/x.svg); resolve them for previews in the admin.
export const imgSrc = (src) => (typeof src === "string" && src.startsWith("/") ? `${(import.meta.env.VITE_PUBLIC_SITE_URL || "http://localhost:5173").replace(/\/$/, "")}${src}` : src);
