import type { PointerEvent } from "react";

export function tilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const card = (event.target as HTMLElement).closest<HTMLElement>(".hub-card");
  if (!card) return;
  const rect = card.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  card.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`);
  card.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`);
  card.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
  card.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
}

export function untilt(event: PointerEvent<HTMLElement>) {
  event.currentTarget.querySelectorAll<HTMLElement>(".hub-card").forEach((card) => {
    card.style.removeProperty("--mx");
    card.style.removeProperty("--my");
    card.style.removeProperty("--rx");
    card.style.removeProperty("--ry");
  });
}
