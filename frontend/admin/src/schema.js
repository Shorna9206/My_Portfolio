import { BookOpen, BriefcaseBusiness, Award, GraduationCap, Layers, Wrench, Users, FileText, Sparkles, UserRound, Type, Presentation, Heart } from "lucide-react";

const STATUS = { key: "status", label: "Visibility", type: "status" };

// kind: "form" (one object) | "list" (array of items) | "skills" | "root" (several top-level keys)
export const GROUPS = ["Website", "Content"];

export const SECTIONS = [
  { key: "profile", label: "Profile & contact", icon: UserRound, group: "Website", kind: "form", description: "Your name, photos, headline, summary and contact links.",
    fields: [
      { key: "name", label: "Full name", type: "text" },
      { key: "shortName", label: "Short name (navigation)", type: "text" },
      { key: "role", label: "Role line", type: "text", hint: "Small text above the headline, e.g. Researcher / Programmer / Web Developer." },
      { key: "heroTitleLines", label: "Hero headline", type: "lines", hint: "One line per row. The last line is highlighted in gold." },
      { key: "summary", label: "Summary", type: "longtext", wide: true },
      { key: "heroImage", label: "Hero photo", type: "image", hint: "Shown in the arch on the home page. Portrait or square works best." },
      { key: "image", label: "About-page photo", type: "image" },
      { key: "email", label: "Email", type: "text" },
      { key: "phone", label: "Phone", type: "text" },
      { key: "location", label: "Location", type: "text" },
      { key: "birth", label: "Date of birth (optional)", type: "text" },
      { key: "linkedin", label: "LinkedIn URL", type: "text" },
      { key: "github", label: "GitHub URL", type: "text" },
      { key: "interests", label: "Research interests", type: "tags", wide: true },
    ] },
  { key: "site", label: "Site text", icon: Type, group: "Website", kind: "form", description: "Headlines and short texts used on the home page and footer.",
    fields: [
      { key: "statement", label: "Home statement", type: "longtext", wide: true },
      { key: "researchHeadline", label: "Research headline", type: "text", wide: true },
      { key: "researchText", label: "Research paragraph", type: "longtext", wide: true },
      { key: "marquee", label: "Scrolling keywords", type: "tags", wide: true },
      { key: "ctaTitle", label: "Call-to-action headline", type: "text", wide: true },
      { key: "footerText", label: "Footer blurb", type: "longtext", wide: true },
    ] },
  { key: "services", label: "Services", icon: Presentation, group: "Website", kind: "list", itemName: "service", titleKey: "title", subKey: "description", description: "What you offer — shown on the Services page.",
    fields: [{ key: "title", label: "Title", type: "text" }, { key: "description", label: "Description", type: "longtext", wide: true }, STATUS] },

  { key: "projects", label: "Projects", icon: Wrench, group: "Content", kind: "list", itemName: "project", titleKey: "title", subKey: "category", thumb: (i) => i.images?.[0], description: "Case studies with a multi-image gallery.",
    fields: [
      { key: "title", label: "Title", type: "text", wide: true },
      { key: "category", label: "Category", type: "text", hint: "e.g. AI / Computer Vision" },
      { key: "year", label: "Period / year", type: "text" },
      { key: "team", label: "Team", type: "text" },
      { key: "slug", label: "URL slug", type: "slug", from: "title", hint: "Used in the project address. Auto-generated from the title." },
      { key: "summary", label: "Short summary", type: "longtext", wide: true },
      { key: "images", label: "Gallery images", type: "gallery", wide: true, hint: "Add as many as you like. The first image is the cover; click an image on the website to enlarge it." },
      { key: "stack", label: "Technologies", type: "tags", wide: true },
      { key: "problem", label: "The problem", type: "longtext", wide: true },
      { key: "solution", label: "The approach", type: "longtext", wide: true },
      { key: "outcome", label: "Outcome", type: "longtext", wide: true },
      { key: "liveUrl", label: "Live demo link", type: "text" },
      { key: "repoUrl", label: "Source code link", type: "text" },
      { key: "featured", label: "Feature on home page", type: "toggle", hint: "Featured projects appear in “Selected work”." },
      STATUS,
    ] },
  { key: "publications", label: "Research & publications", icon: BookOpen, group: "Content", kind: "list", itemName: "publication", titleKey: "title", subKey: "venue", thumb: (i) => i.images?.[0], description: "Papers with optional figures and screenshots.",
    fields: [
      { key: "title", label: "Title", type: "longtext", wide: true },
      { key: "venue", label: "Venue / journal", type: "text", wide: true },
      { key: "year", label: "Year", type: "text" },
      { key: "doi", label: "DOI / link", type: "text" },
      { key: "abstract", label: "Abstract (optional)", type: "longtext", wide: true },
      { key: "images", label: "Figures & images", type: "gallery", wide: true, hint: "Add several images — figures, certificates, poster, screenshots." },
      STATUS,
    ] },
  { key: "experiences", label: "Experience", icon: BriefcaseBusiness, group: "Content", kind: "list", itemName: "role", titleKey: "role", subKey: "organization", thumb: (i) => i.image, description: "Jobs, internships and teaching roles.",
    fields: [
      { key: "role", label: "Role", type: "text" }, { key: "period", label: "Period", type: "text" },
      { key: "organization", label: "Organisation", type: "text", wide: true },
      { key: "description", label: "Description", type: "longtext", wide: true },
      { key: "image", label: "Logo / photo (optional)", type: "image" }, STATUS,
    ] },
  { key: "education", label: "Education", icon: GraduationCap, group: "Content", kind: "list", itemName: "degree", titleKey: "degree", subKey: "institution", thumb: (i) => i.image, description: "Degrees and academic results.",
    fields: [
      { key: "degree", label: "Degree", type: "text", wide: true }, { key: "institution", label: "Institution", type: "text" }, { key: "period", label: "Period", type: "text" },
      { key: "result", label: "Result / CGPA", type: "text" }, { key: "detail", label: "Thesis / details", type: "longtext", wide: true },
      { key: "coursework", label: "Key courses (optional)", type: "tags", wide: true },
      { key: "image", label: "Institution logo (optional)", type: "image" }, STATUS,
    ] },
  { key: "skills", label: "Skills", icon: Sparkles, group: "Content", kind: "skills", description: "Group your skills by category." },
  { key: "awards", label: "Awards", icon: Award, group: "Content", kind: "list", itemName: "award", titleKey: "title", subKey: "issuer", thumb: (i) => i.image, description: "Awards, scholarships and certificates — add a certificate photo if you have one.",
    fields: [
      { key: "title", label: "Title", type: "longtext", wide: true }, { key: "issuer", label: "Awarded by", type: "text" }, { key: "year", label: "Year", type: "text" },
      { key: "image", label: "Certificate / photo (optional)", type: "image" }, STATUS,
    ] },
  { key: "workshops", label: "Workshops", icon: Layers, group: "Content", kind: "list", itemName: "workshop", titleKey: "title", subKey: "year", thumb: (i) => i.image, description: "Training, seminars and camps.",
    fields: [{ key: "title", label: "Title", type: "longtext", wide: true }, { key: "year", label: "Year", type: "text" }, { key: "image", label: "Photo / certificate (optional)", type: "image" }, STATUS] },
  { key: "leadership", label: "Leadership & volunteering", icon: Users, group: "Content", kind: "list", itemName: "activity", titleKey: "role", subKey: "organization", thumb: (i) => i.image, description: "Community roles and initiatives.",
    fields: [
      { key: "role", label: "Role", type: "text" }, { key: "organization", label: "Organisation", type: "text" }, { key: "period", label: "Period", type: "text" },
      { key: "description", label: "Description", type: "longtext", wide: true }, { key: "image", label: "Photo (optional)", type: "image" }, STATUS,
    ] },
  { key: "references", label: "References", icon: FileText, group: "Content", kind: "list", itemName: "reference", titleKey: "name", subKey: "position", description: "People who can vouch for your work.",
    fields: [{ key: "name", label: "Name", type: "text" }, { key: "email", label: "Email", type: "text" }, { key: "position", label: "Position & institution", type: "longtext", wide: true }, STATUS] },
  { key: "extras", label: "Coursework & interests", icon: Heart, group: "Content", kind: "root", keys: ["coursework", "hobbies"], description: "Short tag lists shown on the About and Research pages.",
    fields: [{ key: "coursework", label: "Coursework", type: "tags", wide: true }, { key: "hobbies", label: "Hobbies & interests", type: "tags", wide: true }] },
];

export const sectionByKey = (k) => SECTIONS.find((s) => s.key === k);

export const blankFor = (fields) =>
  Object.fromEntries(fields.map((f) => [f.key, f.type === "tags" || f.type === "gallery" || f.type === "lines" ? [] : f.type === "toggle" ? false : f.type === "status" ? "published" : ""]));

export const countOf = (content, s) => {
  if (s.kind === "list") return { total: (content[s.key] || []).length, drafts: (content[s.key] || []).filter((i) => i.status === "draft").length };
  if (s.kind === "skills") return { total: (content.skills || []).length, drafts: 0 };
  return null;
};
