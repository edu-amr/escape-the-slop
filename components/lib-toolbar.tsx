"use client";

import { type PointerEvent, useRef } from "react";

import { Icon, type IconName } from "@/components/icon";
import { SegmentedControl } from "@/components/segmented-control";
import type { Dictionary } from "@/data/i18n";
import { CATEGORY_KEYS, type CategoryKey } from "@/data/libs";

export type Order = "latest" | "az" | "shuffle";

const ORDERS: Order[] = ["latest", "az", "shuffle"];

type Props = {
  dict: Dictionary;
  order: Order;
  onOrder: (order: Order) => void;
  categories: CategoryKey[];
  counts: Partial<Record<CategoryKey, number>>;
  onToggle: (key: CategoryKey) => void;
  onAll: () => void;
  shown: number;
  total: number;
};

function Chip({
  active,
  onClick,
  label,
  count,
  icon,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
  icon: IconName;
}) {
  return (
    <button type="button" aria-pressed={active} onClick={onClick} className="g-chip">
      <Icon name={icon} size={14} />
      {label}
      <span>{count}</span>
    </button>
  );
}

export function LibToolbar({
  dict,
  order,
  onOrder,
  categories,
  counts,
  onToggle,
  onAll,
  shown,
  total,
}: Props) {
  const labels: Record<Order, string> = {
    latest: dict.latest,
    az: dict.az,
    shuffle: dict.shuffle,
  };
  const rail = useRef<HTMLDivElement>(null);
  const follow = (event: PointerEvent<HTMLElement>) => {
    const chip = (event.target as HTMLElement).closest<HTMLElement>(".g-chip");
    const box = rail.current;
    if (!chip || !box) return;
    box.style.setProperty("--hx", `${chip.offsetLeft}px`);
    box.style.setProperty("--hw", `${chip.offsetWidth}px`);
    box.setAttribute("data-follow", "");
  };
  const all = Object.values(counts).reduce((sum, value) => sum + value, 0);
  return (
    <div className="g-toolbar">
      <div className="g-head">
        <h2 className="g-head-title">{dict.explore}</h2>
        <SegmentedControl
          label={dict.latest}
          value={order}
          onChange={onOrder}
          options={ORDERS.map((value) => ({
            value,
            label: labels[value],
            icon: value === "shuffle" ? <Icon name="shuffle" size={14} /> : undefined,
          }))}
        />
        <span className="g-count" aria-hidden="true">
          {shown}/{total}
        </span>
      </div>
      <div
        ref={rail}
        role="group"
        aria-label={dict.filter}
        className="g-chips"
        data-lenis-prevent-wheel
        onPointerOver={follow}
        onPointerLeave={() => rail.current?.removeAttribute("data-follow")}
      >
        <i className="g-chips-pill" aria-hidden="true" />
        <Chip
          active={categories.length === 0}
          onClick={onAll}
          label={dict.all}
          count={all}
          icon="cat-all"
        />
        {CATEGORY_KEYS.map((key) => (
          <Chip
            key={key}
            active={categories.includes(key)}
            onClick={() => onToggle(key)}
            label={dict.categories[key]}
            count={counts[key] ?? 0}
            icon={`cat-${key}`}
          />
        ))}
      </div>
    </div>
  );
}
