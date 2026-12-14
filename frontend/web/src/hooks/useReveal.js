import { useEffect } from "react";

// Reveal-on-scroll with automatic stagger for sibling cards.
export default function useReveal(dep) {
  useEffect(() => {
    const els = [...document.querySelectorAll("[data-reveal]:not(.in)")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    els.forEach((el) => {
      const sibs = [...el.parentElement.children].filter((c) => c.hasAttribute("data-reveal"));
      el.style.setProperty("--stagger", `${Math.min(sibs.indexOf(el), 7) * 80}ms`);
    });
    if (!("IntersectionObserver" in window) || reduce) { els.forEach((el) => el.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}
