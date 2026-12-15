"use client";

import { useEffect } from "react";

/**
 * Revela `[data-reveal]` ao entrar na tela (fade + subida de 14px, curva única).
 * Elementos que entram juntos ganham um atraso escalonado de 60ms.
 */
export function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.classList.add("g-reveal-ready");

    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, index) => {
            const el = entry.target as HTMLElement;
            el.style.setProperty("--d", `${Math.min(index, 8) * 60}ms`);
            el.classList.add("is-in");
            io.unobserve(el);
          });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    const watch = (node: ParentNode) =>
      node.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    watch(document);
    let queued = false;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        watch(document);
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      root.classList.remove("g-reveal-ready");
    };
  }, []);
  return null;
}
