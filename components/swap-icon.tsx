import type { CSSProperties } from "react";

import { Icon, type IconName } from "@/components/icon";

/** Ícone que sai por um lado e volta pelo outro no hover do pai (a, button, .g-card, .g-pager). */
export function SwapIcon({
  name,
  size = 14,
  dx = 1,
  dy = 0,
}: {
  name: IconName;
  size?: number;
  dx?: number;
  dy?: number;
}) {
  return (
    <span className="g-swap" style={{ "--dx": dx, "--dy": dy } as CSSProperties}>
      <span>
        <Icon name={name} size={size} />
      </span>
      <span aria-hidden="true">
        <Icon name={name} size={size} />
      </span>
    </span>
  );
}
