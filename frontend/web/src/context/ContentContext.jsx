import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { defaultContent } from "../data/defaults";
import { normalizeContent, publicView } from "../data/normalize";

const API = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");
const Ctx = createContext(publicView(defaultContent));

export function ContentProvider({ children }) {
  const [remote, setRemote] = useState(null);
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch(`${API}/api/portfolio`, { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled && data.content) setRemote(data.content);
      } catch { /* offline or API not configured: bundled defaults stay in use */ }
    };
    load();
    const t = setInterval(load, 30000);
    return () => { cancelled = true; clearInterval(t); };
  }, []);
  const value = useMemo(() => publicView(normalizeContent(remote || {}, defaultContent)), [remote]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useContent = () => useContext(Ctx);

export const safeUrl = (u = "") => (/^(https?:|mailto:|tel:|\/)/i.test(String(u).trim()) ? u : "#");
