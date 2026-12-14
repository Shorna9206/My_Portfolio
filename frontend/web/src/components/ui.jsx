import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";

export function Button({ to, href, variant = "primary", children, icon = true, ...rest }) {
  const cls = `btn ${variant}`;
  const inner = <>{children}{icon && <ArrowUpRight size={16} aria-hidden />}</>;
  if (to) return <Link className={cls} to={to} {...rest}>{inner}</Link>;
  if (href) return <a className={cls} href={href} {...(/^https?:/i.test(href) ? { target: "_blank", rel: "noreferrer" } : {})} {...rest}>{inner}</a>;
  return <button className={cls} {...rest}>{inner}</button>;
}

export function SectionTitle({ number, eyebrow, title, text }) {
  return <div className="section-title" data-reveal>
    <div><span className="eyebrow">{number} / {eyebrow}</span><h2>{title}</h2></div>
    {text && <p>{text}</p>}
  </div>;
}

export function PageHero({ kicker, title, sub }) {
  return <section className="page-hero"><div className="container">
    <span className="eyebrow">{kicker}</span>
    <h1>{title}</h1>
    {sub && <p>{sub}</p>}
  </div></section>;
}

export const Tags = ({ items = [], className = "tags" }) =>
  items.length ? <div className={className}>{items.map((x) => <span key={x}>{x}</span>)}</div> : null;

export function Counter({ to }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let raf;
    const run = () => {
      const start = performance.now();
      const tick = (t) => {
        const p = Math.min((t - start) / 1100, 1);
        setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { run(); io.disconnect(); } });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <strong ref={ref}>{val}</strong>;
}

// Image grid with a keyboard-accessible lightbox.
export function Gallery({ images = [], alt = "Image", className = "gallery" }) {
  const [open, setOpen] = useState(-1);
  useEffect(() => {
    if (open < 0) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(-1);
      if (e.key === "ArrowRight") setOpen((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft") setOpen((i) => (i - 1 + images.length) % images.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, images.length]);
  if (!images.length) return null;
  return <>
    <div className={`${className} g-${Math.min(images.length, 4)}`}>
      {images.map((src, i) => <button type="button" key={`${src}-${i}`} onClick={() => setOpen(i)} aria-label={`Open ${alt} ${i + 1}`}>
        <img src={src} alt={`${alt} ${i + 1}`} loading={i ? "lazy" : "eager"} />
      </button>)}
    </div>
    {open >= 0 && <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setOpen(-1)}>
      <button className="lb-close" aria-label="Close" onClick={() => setOpen(-1)}><X /></button>
      {images.length > 1 && <button className="lb-nav prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + images.length) % images.length); }}><ChevronLeft /></button>}
      <img src={images[open]} alt={`${alt} ${open + 1}`} onClick={(e) => e.stopPropagation()} />
      {images.length > 1 && <button className="lb-nav next" aria-label="Next" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % images.length); }}><ChevronRight /></button>}
      <span className="lb-count">{open + 1} / {images.length}</span>
    </div>}
  </>;
}

export function ProjectCard({ project, index }) {
  return <Link to={`/projects/${project.slug}`} className="project-card" data-reveal>
    <div className="project-media">
      {project.images?.[0] ? <img src={project.images[0]} alt={project.title} loading="lazy" /> : <div className="media-empty" />}
      <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
      <span className="project-view">View <ArrowUpRight size={15} /></span>
    </div>
    <div className="project-info">
      <div><span className="eyebrow">{project.category}</span><h3>{project.title}</h3></div>
      <span className="project-year">{project.year}</span>
    </div>
  </Link>;
}
