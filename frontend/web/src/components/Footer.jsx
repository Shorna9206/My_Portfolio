import { ArrowUpRight, Mail, Github, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";
import { useContent, safeUrl } from "../context/ContentContext";

export default function Footer() {
  const { profile, site } = useContent();
  return <footer className="footer"><div className="container">
    <div className="footer-top">
      <div><span className="eyebrow">Let's connect</span><h2>Have an idea?<br /><em>Let's talk.</em></h2></div>
      <Link className="circle-arrow" to="/contact" aria-label="Go to contact page"><ArrowUpRight size={26} /></Link>
    </div>
    <div className="footer-grid">
      <p className="muted">{site.footerText}</p>
      <nav className="footer-links" aria-label="Footer"><Link to="/about">About</Link><Link to="/projects">Projects</Link><Link to="/research">Research</Link><Link to="/contact">Contact</Link></nav>
      <div className="footer-social">
        {profile.github && <a href={safeUrl(profile.github)} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>}
        {profile.linkedin && <a href={safeUrl(profile.linkedin)} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>}
        {profile.email && <a href={`mailto:${profile.email}`}><Mail size={16} /> Email</a>}
      </div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span><span>Designed &amp; built with React</span></div>
  </div></footer>;
}
