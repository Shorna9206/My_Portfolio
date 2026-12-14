// Shared content normaliser (identical copy lives in frontend/admin/src/data/normalize.js).
// Accepts legacy shapes (tuples / plain strings) and always returns the current object shapes.

export const SECTION_KEYS = [
  "profile", "site", "education", "experiences", "skills", "projects", "publications",
  "awards", "workshops", "leadership", "references", "services", "coursework", "hobbies"
];

const str = (v) => (v === undefined || v === null ? "" : String(v));
const arr = (v) => (Array.isArray(v) ? v : []);
const strList = (v) => arr(v).map(str).map((s) => s.trim()).filter(Boolean);
const status = (v) => (v === "draft" ? "draft" : "published");
const uid = () => Math.random().toString(36).slice(2, 10);

export const slugify = (s) =>
  str(s).toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || `item-${uid()}`;

export function normalizeContent(raw = {}, defaults = {}) {
  const src = { ...defaults, ...(raw || {}) };
  const out = {};

  out.profile = { ...(defaults.profile || {}), ...(src.profile || {}) };
  out.profile.interests = strList(out.profile.interests);
  out.profile.heroTitleLines = strList(out.profile.heroTitleLines);
  out.site = { ...(defaults.site || {}), ...(src.site || {}) };
  out.site.marquee = strList(out.site.marquee);

  out.education = arr(src.education).map((e) => ({
    degree: str(e.degree), period: str(e.period), institution: str(e.institution), result: str(e.result),
    detail: str(e.detail), coursework: strList(e.coursework), image: str(e.image), status: status(e.status),
  }));
  out.experiences = arr(src.experiences).map((e) => ({
    role: str(e.role), period: str(e.period), organization: str(e.organization),
    description: str(e.description), image: str(e.image), status: status(e.status),
  }));

  const sk = src.skills;
  if (Array.isArray(sk)) out.skills = sk.map((g) => ({ name: str(g.name), items: strList(g.items) }));
  else out.skills = Object.entries(sk || {}).map(([name, items]) => ({ name, items: strList(items) }));

  out.projects = arr(src.projects).map((p) => {
    const images = strList(p.images && p.images.length ? p.images : p.image ? [p.image] : []);
    return {
      slug: str(p.slug) || slugify(p.title), title: str(p.title), year: str(p.year), category: str(p.category),
      team: str(p.team), summary: str(p.summary), stack: strList(p.stack), problem: str(p.problem),
      solution: str(p.solution), outcome: str(p.outcome), images, image: images[0] || "",
      liveUrl: str(p.liveUrl), repoUrl: str(p.repoUrl), featured: !!p.featured, status: status(p.status),
    };
  });
  out.publications = arr(src.publications).map((p) => ({
    title: str(p.title), venue: str(p.venue), year: str(p.year), doi: str(p.doi), abstract: str(p.abstract),
    images: strList(p.images), status: status(p.status),
  }));
  out.awards = arr(src.awards).map((a) =>
    typeof a === "string" ? { title: a, issuer: "", year: "", image: "", status: "published" }
      : { title: str(a.title), issuer: str(a.issuer), year: str(a.year), image: str(a.image), status: status(a.status) });
  out.workshops = arr(src.workshops).map((w) =>
    typeof w === "string" ? { title: w, year: "", image: "", status: "published" }
      : { title: str(w.title), year: str(w.year), image: str(w.image), status: status(w.status) });
  out.leadership = arr(src.leadership).map((l) =>
    Array.isArray(l)
      ? { role: str(l[0]), organization: str(l[1]), period: str(l[2]), description: str(l[3]), image: "", status: "published" }
      : { role: str(l.role), organization: str(l.organization), period: str(l.period), description: str(l.description), image: str(l.image), status: status(l.status) });
  out.references = arr(src.references).map((r) =>
    Array.isArray(r)
      ? { name: str(r[0]), position: str(r[1]), email: str(r[2]), status: "published" }
      : { name: str(r.name), position: str(r.position), email: str(r.email), status: status(r.status) });
  out.services = arr(src.services).map((s) => ({ title: str(s.title), description: str(s.description), status: status(s.status) }));
  out.coursework = strList(src.coursework);
  out.hobbies = strList(src.hobbies);
  return out;
}

const LISTS = ["education", "experiences", "projects", "publications", "awards", "workshops", "leadership", "references", "services"];

// Removes items marked as draft. Used by the public website.
export function publicView(content) {
  const out = { ...content };
  for (const k of LISTS) out[k] = (content[k] || []).filter((i) => i.status !== "draft");
  return out;
}
