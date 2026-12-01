"use client";

import { type ReactNode, useLayoutEffect, useRef } from "react";

type Option<T extends string> = { value: T; label: string; icon?: ReactNode };

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
}) {
  const group = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useLayoutEffect(() => {
    const element = group.current;
    if (!element) return;
    const place = (animate: boolean) => {
      const picked = element.querySelector<HTMLElement>('[aria-checked="true"]');
      if (!picked) return;
      element.toggleAttribute("data-still", !animate);
      element.style.setProperty("--dh-seg-left", `${picked.offsetLeft}px`);
      element.style.setProperty("--dh-seg-width", `${picked.offsetWidth}px`);
      element.setAttribute("data-ready", "");
    };
    place(!first.current);
    first.current = false;
    const watcher = new ResizeObserver(() => place(false));
    watcher.observe(element);
    return () => watcher.disconnect();
  }, [value]);

  return (
    <div className="dh-seg" role="radiogroup" aria-label={label} ref={group}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.icon}
          {option.label}
        </button>
      ))}
    </div>
  );
}
