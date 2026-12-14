import { Link } from "react-router-dom";
import { ArrowUpRight, Award, BookOpen, BriefcaseBusiness, MapPin, Download } from "lucide-react";
import { useContent } from "../context/ContentContext";
import { Button, SectionTitle, ProjectCard } from "../components/ui";

const num = (e) => { const m = String(e?.result ?? "").match(/[0-9]+(?:\.[0-9]+)?/); return m ? Number(m[0]).toFixed(2) : null; };

export default function Home() {
  const { profile, site, education, experiences, projects, publications } = useContent();
  const bsc = education.find((e) => /b\.?sc|bachelor/i.test(e.degree));
  const msc = education.find((e) => /m\.?sc|master/i.test(e.degree));
  const current = experiences[0];
  const lines = profile.heroTitleLines.length ? profile.heroTitleLines : [profile.role];
  const featured = projects.filter((p) => p.featured);
  const shown = (featured.length ? featured : projects).slice(0, 3);
  const marquee = site.marquee.join("  •  ") + "  •  ";
  const chips = [msc && num(msc) && ["M.Sc CGPA", num(msc)], bsc && num(bsc) && ["B.Sc CGPA", num(bsc)], ["Roles held", `${experiences.length}`]].filter(Boolean);
  return <>
    <section className="hero">
      <div className="hero-bg" aria-hidden />
      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="eyebrow hero-in" style={{ "--d": 0 }}>{profile.role}</span>
          <h1>{lines.map((l, i) => <span key={i} className={`hero-in ${i === lines.length - 1 && lines.length > 1 ? "accent" : ""}`} style={{ "--d": i + 1 }}>{l}</span>)}</h1>
          <p className="hero-in" style={{ "--d": lines.length + 1 }}>{profile.summary}</p>
          <div className="hero-actions hero-in" style={{ "--d": lines.length + 2 }}>
            <Button to="/projects">Explore work</Button>
            <Button to="/resume" variant="ghost" icon={false}>View resume <Download size={15} /></Button>
          </div>
          <div className="hero-meta hero-in" style={{ "--d": lines.length + 3 }}><MapPin size={14} /> {profile.location}</div>
        </div>
        <div className="hero-visual hero-in" style={{ "--d": 2 }}>
          <div className="hero-frame">
            <img src={profile.heroImage || profile.image || "/assets/hero-profile.jpg"} alt={profile.shortName || profile.name} fetchpriority="high" />
          </div>
          <ul className="hero-chips">{chips.map(([k, v]) => <li key={k}><strong>{v}</strong><span>{k}</span></li>)}</ul>
        </div>
      </div>
    </section>

    <section className="statement section-pad"><div className="container statement-grid">
      <span className="eyebrow">01 / Profile</span>
      <h2 data-reveal>{site.statement}</h2>
    </div></section>

    <section className="section-pad quick-profile"><div className="container quick-grid">
      <article data-reveal><BriefcaseBusiness /><span>Current role</span><h3>{current?.role || "Professional experience"}</h3><p>{current?.organization}</p></article>
      <article data-reveal><BookOpen /><span>Research focus</span><h3>{profile.interests.slice(0, 2).join(" & ") || "Research & development"}</h3><p>{profile.interests.join(", ")}</p></article>
      <article data-reveal><Award /><span>Publications</span><h3>{publications.length} published {publications.length === 1 ? "paper" : "papers"}</h3><p>{publications[0]?.title || "Research publications"}</p></article>
    </div></section>

    <section className="section-pad"><div className="container">
      <SectionTitle number="02" eyebrow="Selected work" title="Built with purpose." text="Academic, research and software projects grounded in practical problems and implementation." />
      <div className="project-grid">{shown.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}</div>
      <div className="center-link"><Link to="/projects">View all projects <ArrowUpRight size={17} /></Link></div>
    </div></section>

    {marquee.trim().length > 3 && <section className="marquee" aria-hidden><div className="marquee-track"><span>{marquee}</span><span>{marquee}</span></div></section>}

    <section className="section-pad dark-panel"><div className="container split">
      <div><span className="eyebrow">03 / Research</span><h2 data-reveal>{site.researchHeadline}</h2></div>
      <div data-reveal><p className="large-muted">{site.researchText}</p><Button to="/research">Explore research</Button></div>
    </div></section>

    <section className="section-pad"><div className="container">
      <SectionTitle number="04" eyebrow="Journey" title="Experience that compounds." text="Roles across development, support and teaching." />
      <div className="journey-grid">{experiences.map((e, i) => <article key={`${e.role}-${i}`} data-reveal><span>{String(i + 1).padStart(2, "0")}</span><small>{e.period}</small><h3>{e.role}</h3><p>{e.organization}</p></article>)}</div>
    </div></section>

    <section className="cta section-pad"><div className="container">
      <span className="eyebrow">05 / Contact</span>
      <h2 data-reveal>{site.ctaTitle}</h2>
      <Button href={`mailto:${profile.email}`} variant="dark">Start a conversation</Button>
    </div></section>
  </>;
}
