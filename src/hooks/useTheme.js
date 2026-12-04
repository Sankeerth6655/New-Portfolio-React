import { useCallback, useEffect, useState } from "react";

const root = () => document.documentElement;

export default function useTheme() {
  const [theme, setTheme] = useState(() => root().getAttribute("data-theme") || "dark");

  useEffect(() => {
    root().setAttribute("data-theme", theme);
    try { localStorage.setItem("theme", theme); } catch { /* storage unavailable */ }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#150F0D" : "#F5ECE4");
  }, [theme]);

  // Circular "ink spill" reveal from the click point (View Transitions API), with a plain fallback.
  const toggle = useCallback((e) => {
    const next = theme === "dark" ? "light" : "dark";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) { setTheme(next); return; }

    const x = e?.clientX ?? window.innerWidth / 2;
    const y = e?.clientY ?? 0;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const t = document.startViewTransition(() => {
      root().setAttribute("data-theme", next);
      setTheme(next);
    });
    t.ready.then(() => {
      root().animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(.7,0,.3,1)", pseudoElement: "::view-transition-new(root)" }
      );
    }).catch(() => {});
  }, [theme]);

  return { theme, toggle };
}
