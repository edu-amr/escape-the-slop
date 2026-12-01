"use client";

import { useEffect, useState } from "react";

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

  useEffect(() => {
    const onScroll = () => {
      const footer = document.querySelector(".hub-footer");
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
      className="hub-notch"
      data-away={away || undefined}
      role="toolbar"
      aria-label={label}
      style={{ "--fill": `${(shown / total) * 100}%` } as React.CSSProperties}
    >
      <output className="hub-notch-count" aria-live="polite">
        <b>{shown}</b>/{total}
      </output>
      <i aria-hidden="true" />
      <button type="button" onClick={onSearch} aria-keyshortcuts="Meta+K Control+K">
        <Icon name="lightning" size={15} />
        {label}
        <KeyChip>⌘K</KeyChip>
      </button>
      <button
        type="button"
        aria-label="Top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <Icon name="arrow-up" size={15} />
      </button>
    </div>
  );
}
