import "../styles/icon.css";

import type { CSSProperties } from "react";

import { cn } from "../lib/cn";
import { SOLAR_LINEAR } from "./icons/solar-linear";

export type IconName = keyof typeof SOLAR_LINEAR;

type Props = {
  name: IconName;
  size?: number;
  className?: string;
  style?: CSSProperties;
  title?: string;
  "aria-label"?: string;
};

/** Ícones Solar, estilo linear (traço 1.5, pontas arredondadas). */
export function Icon({
  name,
  size = 16,
  className,
  style,
  title,
  "aria-label": label,
}: Props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      className={cn("ui-icon", className)}
      data-icon-name={name}
      style={style}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {title ? <title>{title}</title> : null}
      <g dangerouslySetInnerHTML={{ __html: SOLAR_LINEAR[name] }} />
    </svg>
  );
}
