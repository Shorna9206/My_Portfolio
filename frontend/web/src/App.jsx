import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { ContentProvider } from "./context/ContentContext";
import useLenis from "./hooks/useLenis";
import useReveal from "./hooks/useReveal";
import useCardEffects from "./hooks/useCardEffects";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import Home from "./pages/Home";
import { About, Skills, Projects, ProjectDetail, Experience, Research, Services, Resume, Contact, NotFound } from "./pages/Pages";

function Layout({ theme, setTheme }) {
  const { pathname } = useLocation();
  useLenis();
  useReveal(pathname);
  useCardEffects();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [pathname]);
  return <>
    <ScrollProgress /><Navbar theme={theme} setTheme={setTheme} />
    <main key={pathname} className="page">
      <Routes>
        <Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} /><Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/experience" element={<Experience />} /><Route path="/research" element={<Research />} />
        <Route path="/services" element={<Services />} /><Route path="/resume" element={<Resume />} />
        <Route path="/contact" element={<Contact />} /><Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer />
  </>;
}

export default function App() {
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem("theme") === "light" ? "light" : "dark"; } catch { return "dark"; } });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch {}
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0a0f1c" : "#f7f5ef");
  }, [theme]);
  return <ContentProvider><Layout theme={theme} setTheme={setTheme} /></ContentProvider>;
}
