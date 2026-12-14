import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight, Sun, Moon } from "lucide-react";
import { useContent } from "../context/ContentContext";

const links = [["Home", "/"], ["About", "/about"], ["Skills", "/skills"], ["Projects", "/projects"], ["Experience", "/experience"], ["Research", "/research"], ["Contact", "/contact"]];

export default function Navbar({ theme, setTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { profile } = useContent();
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  const initials = (profile.shortName || profile.name || "RS").split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const toggle = <button className="icon-btn" aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}</button>;
  return <header className={`nav-wrap ${scrolled ? "scrolled" : ""}`}>
    <nav className="nav container" aria-label="Primary">
      <Link className="brand" to="/"><i>{initials}</i><b>{(profile.shortName || profile.name || "").toUpperCase()}</b></Link>
      <div className="desktop-nav">
        {links.map(([label, href]) => <NavLink key={href} to={href} end={href === "/"}>{label}</NavLink>)}
        <Link className="nav-resume" to="/resume">Resume <ArrowUpRight size={14} /></Link>
        {toggle}
      </div>
      <div className="mobile-actions">{toggle}<button className="icon-btn" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><Menu size={18} /></button></div>
    </nav>
    {open && <div className="mobile-overlay" role="dialog" aria-modal="true">
      <div className="mobile-top container"><span className="brand"><i>{initials}</i><b>{(profile.shortName || "").toUpperCase()}</b></span><button className="icon-btn" aria-label="Close menu" onClick={() => setOpen(false)}><X size={18} /></button></div>
      <div className="mobile-links container">
        {[...links, ["Resume", "/resume"]].map(([label, href], i) => <NavLink key={href} to={href} end={href === "/"} style={{ "--i": i }}>{label}</NavLink>)}
      </div>
    </div>}
  </header>;
}
