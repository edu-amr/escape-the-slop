"use client";

import { useLayoutEffect, useRef } from "react";

export function FitText({ text, className }: { text: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const span = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const element = box.current;
    const inner = span.current;
    if (!element || !inner) return;
    const fit = () => {
      element.style.fontSize = "100px";
      const width = inner.getBoundingClientRect().width;
      if (width) element.style.fontSize = `${(100 * element.clientWidth) / width}px`;
    };
    fit();
    document.fonts.ready.then(fit);
    const watcher = new ResizeObserver(fit);
    watcher.observe(element);
    return () => watcher.disconnect();
  }, [text]);

  return (
    <div ref={box} className={className} aria-hidden="true">
      <span ref={span}>{text}</span>
    </div>
  );
}
