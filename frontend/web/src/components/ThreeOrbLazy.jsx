import { lazy, Suspense } from "react";
const ThreeOrb = lazy(() => import("./ThreeOrb"));
export default function ThreeOrbLazy() {
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return <div className="three-orb static-orb" aria-hidden />;
  return <Suspense fallback={<div className="three-orb static-orb" aria-hidden />}><ThreeOrb /></Suspense>;
}
