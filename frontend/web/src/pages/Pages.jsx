import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowUpRight, Download, ExternalLink, Github, Linkedin, Mail, MapPin, Printer } from "lucide-react";
import { useContent, safeUrl } from "../context/ContentContext";
import { Button, Counter, Gallery, PageHero, ProjectCard, SectionTitle, Tags } from "../components/ui";
import ThreeOrbLazy from "../components/ThreeOrbLazy";

const pad = (i) => String(i + 1).padStart(2, "0");

export function About() {
  const { profile, education, leadership, workshops, coursework } = useContent();
  return <>
    <PageHero kicker="01 / About" title={<>A researcher with a <em>builder's mindset.</em></>} sub="A Computer Science professional whose journey spans research, programming, web development, technical support and teaching." />
    <section className="section-pad"><div className="container about-intro">
      <figure className="about-photo"><img src={profile.image || "/assets/profile.png"} alt={profile.shortName || profile.name} /><figcaption><b>{profile.shortName || profile.name}</b><small>{profile.role}</small></figcaption></figure>
      <div><span className="eyebrow">Profile</span><h2 className="about-big" data-reveal>Building useful systems with <em>research-led thinking.</em></h2><p className="large-muted" data-reveal>{profile.summary}</p><Tags items={profile.interests} className="tags" /></div>
    </div></section>
    <section className="section-pad"><div className="container two-col">
      <div><SectionTitle number="01" eyebrow="Education" title="Foundations." />
        <div className="timeline">{education.map((e, i) => <article key={i} data-reveal>
          {e.image && <img className="logo-thumb" src={e.image} alt="" />}
          <span>{e.period}</span><h3>{e.degree}</h3><b>{e.institution}</b>
          <p>{e.result && <>Result: {e.result}. </>}{e.detail}</p><Tags items={e.coursework} className="tags small" /></article>)}</div></div>
      <aside className="about-card" data-reveal><span className="eyebrow">Coursework</span><Tags items={coursework} className="tags small" />
        <div className="about-contact"><p><MapPin size={15} /> {profile.location}</p><p><Mail size={15} /> {profile.email}</p>{profile.birth && <p className="muted">Born {profile.birth}</p>}</div></aside>
    </div></section>
    {leadership.length > 0 && <section className="section-pad light-section"><div className="container">
      <SectionTitle number="02" eyebrow="Leadership & community" title="Beyond the job title." text="Leadership, volunteering and community activities." />
      <div className="card-grid">{leadership.map((x, i) => <article className="info-tile" key={i} data-reveal>
        {x.image && <img className="tile-img" src={x.image} alt={x.organization} loading="lazy" />}
        <div className="tile-top"><span>{pad(i)}</span><small>{x.period}</small></div><h3>{x.role}</h3><b>{x.organization}</b><p>{x.description}</p></article>)}</div>
    </div></section>}
    {workshops.length > 0 && <section className="section-pad"><div className="container">
      <SectionTitle number="03" eyebrow="Workshops & seminars" title="Always learning." />
      <div className="workshop-grid">{workshops.map((w, i) => <article key={i} data-reveal>
        <span>{pad(i)}</span><div><p>{w.title}</p>{w.year && <small>{w.year}</small>}{w.image && <img src={w.image} alt={w.title} loading="lazy" />}</div></article>)}</div>
    </div></section>}
  </>;
}

export function Skills() {
  const { skills } = useContent();
  return <>
    <PageHero kicker="02 / Skills" title={<>Tools for turning <em>questions into systems.</em></>} sub="A focused toolkit spanning programming, web technologies, databases, research and visual communication." />
    <section className="section-pad"><div className="container skills-layout">{skills.map((g, i) => <article className="skill-block" key={i} data-reveal><span className="skill-no">{pad(i)}</span><h3>{g.name}</h3><Tags items={g.items} className="tags" /></article>)}</div></section>
    <section className="section-pad dark-panel"><div className="container split"><h2 data-reveal>Technical depth is useful.<br /><em>Curiosity is essential.</em></h2><p className="large-muted" data-reveal>I enjoy learning new tools when they help solve a real problem better, more clearly or more efficiently.</p></div></section>
  </>;
}

export function Projects() {
  const { projects } = useContent();
  const cats = [...new Set(projects.map((p) => p.category).filter(Boolean))];
  const [filter, setFilter] = useState("All");
  const list = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  return <>
    <PageHero kicker="03 / Projects" title={<>Selected work, <em>explained.</em></>} sub="Academic and software projects grounded in practical problems, research and user-focused implementation." />
    <div className="container projects-stats">
      <div><Counter to={projects.length} /><span>Projects</span></div>
      <div><Counter to={cats.length} /><span>Focus areas</span></div>
      <div><Counter to={projects.reduce((a, p) => a + p.stack.length, 0)} /><span>Technologies</span></div>
    </div>
    <section className="section-pad pt0"><div className="container">
      {cats.length > 1 && <div className="filters" role="tablist">{["All", ...cats].map((c) => <button key={c} role="tab" aria-selected={filter === c} className={filter === c ? "on" : ""} onClick={() => setFilter(c)}>{c}</button>)}</div>}
      <div className="project-grid">{list.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}</div>
      {!list.length && <p className="muted">No projects yet.</p>}
    </div></section>
  </>;
}

export function ProjectDetail() {
  const { slug } = useParams();
  const { projects } = useContent();
  const idx = projects.findIndex((x) => x.slug === slug);
  const p = projects[idx];
  if (!p) return <NotFound />;
  const next = projects[(idx + 1) % projects.length];
  return <>
    <PageHero kicker={`Project / ${p.category}`} title={p.title} sub={p.summary} />
    {p.images.length > 0 && <section className="detail-gallery"><div className="container"><Gallery images={p.images} alt={p.title} className="gallery project-gallery" /></div></section>}
    <section className="section-pad"><div className="container detail-grid">
      <aside><span className="eyebrow">Technology</span><Tags items={p.stack} className="tags" />
        <span className="eyebrow detail-label">Year</span><p>{p.year}</p><span className="eyebrow detail-label">Team</span><p>{p.team}</p>
        {(p.liveUrl || p.repoUrl) && <div className="detail-links">{p.liveUrl && <Button href={safeUrl(p.liveUrl)}>Live demo</Button>}{p.repoUrl && <Button href={safeUrl(p.repoUrl)} variant="ghost" icon={false}><Github size={15} /> Source</Button>}</div>}
      </aside>
      <article className="detail-copy">
        {p.problem && <><span className="eyebrow">01 / The problem</span><h2>{p.problem}</h2></>}
        {p.solution && <><span className="eyebrow">02 / The approach</span><p>{p.solution}</p></>}
        {p.outcome && <><span className="eyebrow">03 / Outcome</span><p>{p.outcome}</p></>}
        <div className="detail-nav"><Link className="text-link" to="/projects">← All projects</Link>{next && next.slug !== p.slug && <Link className="text-link" to={`/projects/${next.slug}`}>Next: {next.title} →</Link>}</div>
      </article>
    </div></section>
  </>;
}

export function Experience() {
  const { experiences } = useContent();
  return <>
    <PageHero kicker="04 / Experience" title={<>Work shaped by <em>responsibility.</em></>} sub="Professional experience across GIS-based development, web development, technical support and teaching." />
    <section className="section-pad"><div className="container experience-list">{experiences.map((e, i) => <article className="experience-item" key={i} data-reveal>
      <div className="exp-year">{e.period}</div>
      <div>{e.image && <img className="logo-thumb" src={e.image} alt="" />}<span className="eyebrow">{pad(i)}</span><h2>{e.role}</h2><h4>{e.organization}</h4><p>{e.description}</p></div></article>)}</div></section>
  </>;
}

export function Research() {
  const { publications, awards, hobbies, references } = useContent();
  return <>
    <PageHero kicker="05 / Research" title={<>Questions become <em>evidence.</em></>} sub="Research interests and published work across machine learning, deep learning, Bangla NLP and data-driven methods." />
    <section className="section-pad"><div className="container research-intro">
      <div><span className="eyebrow">Research interests</span><h2>Digital image processing.<br />Pattern recognition.<br /><em>AI &amp; machine learning.</em></h2></div>
      <ThreeOrbLazy />
    </div></section>
    <section className="section-pad light-section"><div className="container">
      <SectionTitle number="01" eyebrow="Publications" title="Published research." />
      <div className="publication-list">{publications.map((p, i) => <article key={i} data-reveal>
        <span>{pad(i)}</span>
        <div><h3>{p.title}</h3><p className="muted">{[p.venue, p.year].filter(Boolean).join(" • ")}</p>
          {p.abstract && <p className="abstract">{p.abstract}</p>}
          <Gallery images={p.images} alt={p.title} className="gallery pub-gallery" />
          {p.doi && <a className="text-link" href={safeUrl(p.doi)} target="_blank" rel="noreferrer">View publication <ArrowUpRight size={14} /></a>}</div></article>)}</div>
    </div></section>
    {awards.length > 0 && <section className="section-pad"><div className="container">
      <SectionTitle number="02" eyebrow="Awards" title="Milestones." />
      <div className="award-grid">{awards.map((a, i) => <div key={i} data-reveal>
        <span>{pad(i)}</span><div><p>{a.title}</p>{(a.issuer || a.year) && <small>{[a.issuer, a.year].filter(Boolean).join(" • ")}</small>}{a.image && <img src={a.image} alt={a.title} loading="lazy" />}</div></div>)}</div>
    </div></section>}
    <section className="section-pad light-section"><div className="container research-extra">
      <div data-reveal><span className="eyebrow">Hobbies &amp; interests</span><h2 className="extra-title">Writing. Painting.<br /><em>Graphics &amp; design.</em></h2><Tags items={hobbies} className="tags" /></div>
      {references.length > 0 && <div data-reveal><span className="eyebrow">References</span><div className="reference-list">{references.map((r, i) => <article key={i}><h3>{r.name}</h3><p>{r.position}</p>{r.email && <a href={`mailto:${r.email}`}>{r.email} <ExternalLink size={13} /></a>}</article>)}</div></div>}
    </div></section>
  </>;
}

export function Services() {
  const { services } = useContent();
  return <>
    <PageHero kicker="06 / Services" title={<>From idea to <em>working system.</em></>} sub="Areas where research thinking and implementation experience come together." />
    <section className="section-pad"><div className="container service-list">{services.map((s, i) => <article key={i} data-reveal><span>{pad(i)}</span><h2>{s.title}</h2><p>{s.description}</p><ArrowUpRight size={22} /></article>)}</div></section>
  </>;
}

function RSection({ title, children }) { return <section className="resume-section"><h3>{title}</h3>{children}</section>; }

export function Resume() {
  const { profile, education, experiences, projects, skills, publications, awards, leadership } = useContent();
  return <>
    <PageHero kicker="07 / Resume" title={<>A concise record of <em>the journey.</em></>} sub="A web version of the professional CV with a print-friendly layout." />
    <section className="resume-actions container"><button className="btn primary" onClick={() => window.print()}><Printer size={16} /> Print / Save PDF</button><a className="btn ghost" href={`mailto:${profile.email}`}><Mail size={16} /> Contact</a></section>
    <section className="resume-sheet container">
      <div className="resume-head"><div><h2>{profile.name}</h2><p>{profile.role}</p><span>{[profile.email, profile.phone, profile.location].filter(Boolean).join(" • ")}</span></div></div>
      <div className="resume-columns"><div>
        <RSection title="Education">{education.map((e, i) => <div className="resume-entry" key={i}><b>{e.degree}</b><span>{e.period}</span><strong>{e.institution}</strong><p>{e.result && `CGPA / Result: ${e.result}`}<br />{e.detail}</p></div>)}</RSection>
        <RSection title="Experience">{experiences.map((e, i) => <div className="resume-entry" key={i}><b>{e.role}</b><span>{e.period}</span><strong>{e.organization}</strong><p>{e.description}</p></div>)}</RSection>
        <RSection title="Projects">{projects.map((p) => <div className="resume-entry" key={p.slug}><b>{p.title}</b><span>{p.year} • {p.team}</span><p>{p.summary}</p></div>)}</RSection>
      </div><div>
        <RSection title="Technical skills">{skills.map((g, i) => <div className="skill-line" key={i}><b>{g.name}</b><p>{g.items.join(" • ")}</p></div>)}</RSection>
        <RSection title="Publications">{publications.map((p, i) => <div className="resume-entry" key={i}><b>{p.title}</b><p>{p.venue}<br />{p.doi}</p></div>)}</RSection>
        <RSection title="Awards"><ul>{awards.map((a, i) => <li key={i}>{a.title}</li>)}</ul></RSection>
        <RSection title="Leadership & volunteer">{leadership.map((x, i) => <div className="resume-entry" key={i}><b>{x.role} — {x.organization}</b><span>{x.period}</span><p>{x.description}</p></div>)}</RSection>
      </div></div>
    </section>
  </>;
}

export function Contact() {
  const { profile } = useContent();
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const api = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");
    setSending(true); setStatus({ type: "", text: "" });
    try {
      const r = await fetch(`${api}/api/contact`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "failed");
      setStatus({ type: "ok", text: "Thank you — your message has been sent." }); form.reset();
    } catch {
      setStatus({ type: "err", text: "The form could not be delivered. Opening your email app instead…" });
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(data.subject || "Portfolio contact")}&body=${encodeURIComponent(`${data.message || ""}\n\n— ${data.name || ""} (${data.email || ""})`)}`;
    } finally { setSending(false); }
  }
  return <>
    <PageHero kicker="08 / Contact" title={<>Let's build something <em>meaningful.</em></>} sub="For research, development, collaboration or a thoughtful technology conversation, send a message." />
    <section className="section-pad"><div className="container contact-grid">
      <div><span className="eyebrow">Get in touch</span><h2>Open to thoughtful<br /><em>conversations.</em></h2>
        <div className="contact-info">
          <a href={`mailto:${profile.email}`}><Mail /> {profile.email}</a>
          {profile.linkedin && <a href={safeUrl(profile.linkedin)} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a>}
          {profile.github && <a href={safeUrl(profile.github)} target="_blank" rel="noreferrer"><Github /> GitHub</a>}
          <span><MapPin /> {profile.location}</span>
        </div></div>
      <form className="contact-form" onSubmit={submit}>
        <label>Name<input name="name" required placeholder="Your name" autoComplete="name" /></label>
        <label>Email<input type="email" name="email" required placeholder="you@example.com" autoComplete="email" /></label>
        <label>Subject<input name="subject" required placeholder="What would you like to discuss?" /></label>
        <label>Message<textarea name="message" required rows="6" placeholder="Tell me a little about your idea…" /></label>
        <button className="btn primary" type="submit" disabled={sending}>{sending ? "Sending…" : "Send message"} <ArrowUpRight size={16} /></button>
        {status.text && <p className={`form-status ${status.type}`} role="status">{status.text}</p>}
      </form>
    </div></section>
  </>;
}

export function NotFound() {
  return <section className="page-hero not-found"><div className="container"><span className="eyebrow">404 / Not found</span><h1>This page <em>doesn't exist.</em></h1><Button to="/">Back home</Button></div></section>;
}
