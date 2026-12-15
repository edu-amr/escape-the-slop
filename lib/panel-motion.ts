/** Entrada e saída suaves do modal: fade com leve subida e escala, como nas bibliotecas de UI. */

const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
const EASE_IN = "cubic-bezier(0.4, 0, 1, 1)";

/** Anima a janela e o fundo. `in` abre, `out` fecha; chama `onDone` no fim. Devolve o cancelamento. */
export function animatePanel(
  panel: HTMLElement,
  backdrop: HTMLElement | null,
  direction: "in" | "out",
  onDone?: () => void,
) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    onDone?.();
    return () => {};
  }
  const opening = direction === "in";
  const duration = opening ? 260 : 170;
  const easing = opening ? EASE_OUT : EASE_IN;
  const hidden = { opacity: 0, transform: "translateY(10px) scale(0.97)" };
  const shown = { opacity: 1, transform: "translateY(0) scale(1)" };
  const fill = opening ? "none" : "forwards";

  const animation = panel.animate(opening ? [hidden, shown] : [shown, hidden], {
    duration,
    easing,
    fill,
  });
  const fade = backdrop?.animate(
    [{ opacity: opening ? 0 : 1 }, { opacity: opening ? 1 : 0 }],
    {
      duration,
      easing: "ease-out",
      fill,
    },
  );
  let cancelled = false;
  animation.onfinish = () => {
    if (!cancelled) onDone?.();
  };
  return () => {
    cancelled = true;
    animation.cancel();
    fade?.cancel();
  };
}
