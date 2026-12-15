"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const HOME = "/";

const pad = (value: number) => String(value).padStart(2, "0");

/** 404 como tela azul de videocassete: OSD do VHS, tracking, ruído e uma tela de erro à moda de Windows 9x. */
export function NotFoundTerminal({ libCount }: { libCount: number }) {
  const router = useRouter();
  const root = useRef<HTMLElement>(null);
  const [seconds, setSeconds] = useState(0);
  const [stamp, setStamp] = useState("");

  // contador do videocassete e data impressa na fita
  useEffect(() => {
    const months = [
      "JAN",
      "FEV",
      "MAR",
      "ABR",
      "MAI",
      "JUN",
      "JUL",
      "AGO",
      "SET",
      "OUT",
      "NOV",
      "DEZ",
    ];
    const now = new Date();
    const stampTimer = window.setTimeout(
      () =>
        setStamp(`${months[now.getMonth()]}. ${pad(now.getDate())} ${now.getFullYear()}`),
      0,
    );
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => {
      window.clearTimeout(stampTimer);
      window.clearInterval(timer);
    };
  }, []);

  // rajadas de glitch em intervalos aleatórios
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: number;
    const burst = () => {
      el.classList.add("nf-glitch");
      window.setTimeout(
        () => el.classList.remove("nf-glitch"),
        140 + Math.random() * 280,
      );
      timer = window.setTimeout(burst, 1800 + Math.random() * 4200);
    };
    timer = window.setTimeout(burst, 1600);
    return () => window.clearTimeout(timer);
  }, []);

  // qualquer tecla continua, como na tela azul de verdade
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.key === "Tab") return;
      router.push(HOME);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  const timecode = `${Math.floor(seconds / 3600)}:${pad(Math.floor(seconds / 60) % 60)}:${pad(seconds % 60)}`;

  return (
    <main className="nf" ref={root}>
      <svg width="0" height="0" className="nf-svg" aria-hidden>
        <filter id="nf-distort" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.002 0.07"
            numOctaves="1"
            seed="3"
          >
            <animate
              attributeName="seed"
              values="3;9;5;14;2;8"
              dur="1.2s"
              repeatCount="indefinite"
              calcMode="discrete"
            />
          </feTurbulence>
          <feDisplacementMap
            in="SourceGraphic"
            scale="0"
            xChannelSelector="R"
            yChannelSelector="G"
          >
            <animate
              attributeName="scale"
              values="0;0;0;0;0;70;0;0;22;0;0;0;130;0;0"
              keyTimes="0;.15;.3;.45;.55;.57;.6;.7;.72;.75;.85;.9;.91;.94;1"
              dur="7s"
              repeatCount="indefinite"
            />
          </feDisplacementMap>
        </filter>
      </svg>

      <div className="nf-screen">
        <header className="nf-osd">
          <span className="nf-play">PLAY ▶</span>
          <span>SP {timecode}</span>
        </header>

        <section className="nf-body">
          <h1 className="nf-code" data-text="404" aria-label="Erro 404">
            404
          </h1>

          <div className="nf-bsod">
            <p className="nf-label">ESCAPE THE SLOP</p>
            <p>
              Ocorreu uma exceção 404 em 0028:C0034B23 no driver CURADORIA.VXD. A página
              que você tentou abrir não existe neste endereço.
            </p>
            <p>
              <span className="nf-bullet">*</span> Pressione <kbd>ENTER</kbd> para voltar
              ao início.
            </p>
            <p>
              <span className="nf-bullet">*</span> Pressione <kbd>ESC</kbd> para reiniciar
              a navegação. Você pode perder o rumo.
            </p>
            <p>
              <span className="nf-bullet">*</span> Ou escolha o idioma:{" "}
              <Link className="nf-link" href="/">
                PT
              </Link>{" "}
              <Link className="nf-link" href="/en">
                EN
              </Link>{" "}
              <Link className="nf-link" href="/es">
                ES
              </Link>{" "}
              <Link className="nf-link" href="/fr">
                FR
              </Link>
            </p>
            <p className="nf-stop">
              STOP: 0x00000194 (PAGE_NOT_FOUND) · {libCount} bibliotecas detectadas,
              nenhuma neste endereço.
            </p>
            <p className="nf-continue">
              <Link href={HOME} className="nf-link">
                Pressione qualquer tecla para continuar
              </Link>
              <i className="nf-cursor" aria-hidden />
            </p>
          </div>
        </section>

        <footer className="nf-osd nf-osd-bottom">
          <span>CH 04 · NO SIGNAL</span>
          <span>{stamp}</span>
        </footer>
      </div>

      <div className="nf-band" aria-hidden />
      <div className="nf-noise" aria-hidden />
      <div className="nf-scan" aria-hidden />
      <div className="nf-vignette" aria-hidden />
    </main>
  );
}
