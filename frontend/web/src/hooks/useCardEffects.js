import { useEffect } from "react";

const SPOT = ".quick-grid article,.journey-grid article,.info-tile,.skill-block,.award-grid>div,.workshop-grid article,.about-card,.timeline article,.reference-list article,.service-list article,.publication-list article,.project-card,.experience-item,.contact-form";
const TILT = ".project-card .project-media";

// Cursor-following glow on cards + subtle 3D tilt on project images. Fine pointers only.
export default function useCardEffects() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    let raf = 0;
    const move = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const card = e.target.closest?.(SPOT);
        if (card) {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${e.clientX - r.left}px`);
          card.style.setProperty("--my", `${e.clientY - r.top}px`);
          card.classList.add("spot");
        }
        const t = e.target.closest?.(TILT);
        if (t) {
          const r = t.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
          t.style.setProperty("--rx", `${(-y * 7).toFixed(2)}deg`);
          t.style.setProperty("--ry", `${(x * 9).toFixed(2)}deg`);
        }
      });
    };
    const leave = (e) => {
      const t = e.target.closest?.(TILT);
      if (t && !t.contains(e.relatedTarget)) { t.style.setProperty("--rx", "0deg"); t.style.setProperty("--ry", "0deg"); }
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", leave, { passive: true });
    return () => { cancelAnimationFrame(raf); document.removeEventListener("pointermove", move); document.removeEventListener("pointerout", leave); };
  }, []);
}
