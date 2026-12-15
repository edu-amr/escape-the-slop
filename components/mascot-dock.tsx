"use client";

import { useEffect, useState } from "react";

import { Mascot } from "@/components/mascot";
import { AUTHOR } from "@/lib/site";

/**
 * O mascote do riivo fixo no canto esquerdo da tela. Ele sobe de baixo (com a mola do riivo) assim que a pessoa
 * chega em "Explorar bibliotecas" e fica ali durante a rolagem, convidando ao clique. No hover, cresce um pouco.
 */
export function MascotDock() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const section = document.querySelector(".g-explorer");
    if (!section || typeof IntersectionObserver === "undefined") return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        // aparece quando o explorador entra na tela e continua enquanto a pessoa rola por ele
        setShown(entry.isIntersecting || entry.boundingClientRect.top < 0);
      },
      { rootMargin: "0px 0px -30% 0px" },
    );
    watch.observe(section);
    return () => watch.disconnect();
  }, []);

  return (
    <div className="g-dock" data-shown={shown || undefined}>
      <div className="g-dock-body">
        <Mascot href={AUTHOR.url} />
      </div>
    </div>
  );
}
