"use client";

import { useEffect, useId, useRef, useState } from "react";

/** Pose "mascot" do riivo: a imagem base e a geometria dos dois olhos (em unidades do viewBox). */
const MASCOT = {
  src: "/riivo-mascot.png",
  width: 458,
  height: 320,
  eyes: [
    { cx: 187.3, cy: 217.78, r: 50.48, pr: 25.08 },
    { cx: 291.11, cy: 261.59, r: 50.16, pr: 25.08 },
  ],
} as const;

const EYE_REACH_RATIO = 0.8;
const CLICK_SOUND = "/riivo-click.mp3";

/** Mascote do riivo: as pupilas seguem o mouse, piscam de tempos em tempos e ele pula ao clicar (e abre `href`, se houver). */
export function Mascot({ className, href }: { className?: string; href?: string }) {
  const id = useId().replace(/:/g, "");
  const box = useRef<HTMLSpanElement>(null);
  const pupils = useRef<(SVGGElement | null)[]>([]);
  const audio = useRef<HTMLAudioElement | null>(null);
  const [blinking, setBlinking] = useState(false);
  const reach = (MASCOT.eyes[0].r - MASCOT.eyes[0].pr) * EYE_REACH_RATIO;

  useEffect(() => {
    const apply = (x: number, y: number) => {
      const value = `translate(${x * reach} ${y * reach})`;
      pupils.current.forEach((node) => node?.setAttribute("transform", value));
    };
    apply(0, 0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const current = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let frame = 0;
    const step = () => {
      current.x += (target.x - current.x) * 0.45;
      current.y += (target.y - current.y) * 0.45;
      const done =
        Math.abs(target.x - current.x) < 0.002 && Math.abs(target.y - current.y) < 0.002;
      if (done) {
        current.x = target.x;
        current.y = target.y;
      }
      apply(current.x, current.y);
      frame = done ? 0 : requestAnimationFrame(step);
    };
    const move = (event: PointerEvent) => {
      const element = box.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const distance = Math.max(rect.width, 80);
      target.x = Math.max(
        -1,
        Math.min(1, (event.clientX - (rect.left + rect.width / 2)) / distance),
      );
      target.y = Math.max(
        -1,
        Math.min(1, (event.clientY - (rect.top + rect.height / 2)) / distance),
      );
      if (!frame) frame = requestAnimationFrame(step);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, [reach]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout>;
    const schedule = () => {
      timer = setTimeout(
        () => {
          setBlinking(true);
          timer = setTimeout(() => {
            setBlinking(false);
            schedule();
          }, 150);
        },
        2400 + Math.random() * 3200,
      );
    };
    schedule();
    return () => clearTimeout(timer);
  }, []);

  const onClick = () => {
    const element = box.current;
    if (element && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.animate(
        [{ translate: "0 0" }, { translate: "0 -14%" }, { translate: "0 0" }],
        {
          duration: 420,
          easing: "cubic-bezier(.3,.9,.4,1.1)",
        },
      );
    }
    audio.current ??= new Audio(CLICK_SOUND);
    audio.current.currentTime = 0;
    void audio.current.play().catch(() => undefined);
    if (href) window.open(href, "_blank", "noopener,noreferrer");
  };

  return (
    <span
      ref={box}
      aria-hidden="true"
      onClick={onClick}
      className={className}
      style={{
        position: "relative",
        display: "block",
        flex: "none",
        cursor: "pointer",
        userSelect: "none",
        aspectRatio: `${MASCOT.width} / ${MASCOT.height}`,
      }}
    >
      <img
        src={MASCOT.src}
        alt=""
        width={MASCOT.width}
        height={MASCOT.height}
        draggable={false}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          maxWidth: "none",
        }}
      />
      <svg
        viewBox={`0 0 ${MASCOT.width} ${MASCOT.height}`}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          maxWidth: "none",
        }}
      >
        <defs>
          {MASCOT.eyes.map((eye, index) => (
            <clipPath key={index} id={`${id}-eye-${index}`}>
              <circle cx={eye.cx} cy={eye.cy} r={eye.r - 2} />
            </clipPath>
          ))}
        </defs>
        {MASCOT.eyes.map((eye, index) => (
          <g key={index} clipPath={`url(#${id}-eye-${index})`}>
            <g
              ref={(node) => {
                pupils.current[index] = node;
              }}
            >
              <circle
                cx={eye.cx}
                cy={eye.cy}
                r={eye.pr}
                fill="#121212"
                style={{
                  transform: `scaleY(${blinking ? 0.06 : 1})`,
                  transformBox: "fill-box",
                  transformOrigin: "center",
                  transition: "transform 90ms ease-out",
                }}
              />
            </g>
          </g>
        ))}
      </svg>
    </span>
  );
}
