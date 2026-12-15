"use client";

import { useEffect, useRef, useState } from "react";

import { Icon } from "@/components/icon";
import { KeyChip } from "@/components/key-chip";

export function LibNotch({
  shown,
  total,
  label,
  onSearch,
}: {
  shown: number;
  total: number;
  label: string;
  onSearch: () => void;
}) {
  const [away, setAway] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // o brilho atravessa a tela inteira e precisa saber a largura da barra para posicionar as curvas
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => el.style.setProperty("--bar-w", `${el.offsetWidth}px`);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const footer = document.querySelector(".g-banner");
      const covered = footer
        ? footer.getBoundingClientRect().top < window.innerHeight - 40
        : false;
      setAway(window.scrollY > 520 && !covered);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={root}
      className="g-notch"
      data-away={away || undefined}
      role="toolbar"
      aria-label={label}
    >
      <span className="g-notch-fade" aria-hidden="true" />
      <span className="g-notch-line" aria-hidden="true" />
      <span className="g-notch-glow" aria-hidden="true">
        <i className="g-glow-tail g-glow-tail-left" />
        <span className="g-glow-core">
          <svg className="g-glow-left" viewBox="0 0 100 40" preserveAspectRatio="none">
            <path d="M0 39.2C58 39.2 100 34 100 0" />
          </svg>
          <i className="g-glow-body" />
          <svg className="g-glow-right" viewBox="0 0 100 40" preserveAspectRatio="none">
            <path d="M0 39.2C58 39.2 100 34 100 0" />
          </svg>
        </span>
        <i className="g-glow-tail g-glow-tail-right" />
      </span>
      <output className="mono" aria-live="polite">
        <b>{shown}</b>/{total}
      </output>
      <button type="button" onClick={onSearch} aria-keyshortcuts="Meta+K Control+K">
        <Icon name="search" size={17} />
        {label}
        <KeyChip>⌘K</KeyChip>
      </button>
      <button
        type="button"
        aria-label="Top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <Icon name="arrow-up" size={18} />
      </button>
    </div>
  );
}
