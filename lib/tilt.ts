import type { PointerEvent } from "react";

/** Faz o rótulo de vidro seguir o cursor dentro do tile (como "Download as SVG" na referência). */
export function tilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const tile = (event.target as HTMLElement).closest<HTMLElement>(".g-card-tile");
  if (!tile) return;
  const rect = tile.getBoundingClientRect();
  const x = Math.min(event.clientX - rect.left + 14, rect.width - 130);
  const y = Math.min(event.clientY - rect.top + 14, rect.height - 44);
  tile.style.setProperty("--cx", `${Math.max(8, x).toFixed(0)}px`);
  tile.style.setProperty("--cy", `${Math.max(8, y).toFixed(0)}px`);
}

export function untilt(event: PointerEvent<HTMLElement>) {
  event.currentTarget.querySelectorAll<HTMLElement>(".g-card-tile").forEach((tile) => {
    tile.style.removeProperty("--cx");
    tile.style.removeProperty("--cy");
  });
}
