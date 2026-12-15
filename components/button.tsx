import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/cn";

type Variant = "default" | "glass" | "solid";
type Size = "md" | "lg";

type Props = Omit<ComponentProps<"button">, "children"> & {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  href?: string;
};

const VARIANT: Record<Variant, string> = {
  default: "",
  glass: "g-btn--glass",
  solid: "g-btn--solid",
};

/** Botão do sistema: `default` (preenchimento 6%), `glass` (sobre o banner) e `solid` (tinta cheia, a ação principal); `size="lg"` (40px, raio 9px, 15px) para pares de CTA e para o header. */
export function Button({
  children,
  variant = "default",
  size = "md",
  href,
  className,
  ...props
}: Props) {
  const classes = cn("g-btn", VARIANT[variant], size === "lg" && "g-btn--lg", className);
  if (href) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener" : undefined}
        aria-label={props["aria-label"]}
        title={props.title}
      >
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
