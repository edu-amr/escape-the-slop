"use client";

import { useEffect, useMemo, useState } from "react";

import { LibNotch } from "@/components/lib-notch";
import { LibPalette } from "@/components/lib-palette";
import { LibToolbar, type Order } from "@/components/lib-toolbar";
import type { Dictionary } from "@/data/i18n";
import type { CategoryKey } from "@/data/libs";
import { type LibItem, matchesTerm } from "@/lib/lib-filter";
import { shuffled } from "@/lib/shuffle";
import { tilt, untilt } from "@/lib/tilt";

export function LibExplorer({
  dict,
  items,
  children,
}: {
  dict: Dictionary;
  items: LibItem[];
  children: React.ReactNode[];
}) {
  const [order, setOrder] = useState<Order>("latest");
  const [seed, setSeed] = useState(1);
  const [query, setQuery] = useState("");
  const [categories, setCategories] = useState<CategoryKey[]>([]);
  const [open, setOpen] = useState(false);

  const term = query.trim().toLowerCase();

  const counts = useMemo(() => {
    const map: Partial<Record<CategoryKey, number>> = {};
    for (const item of items) {
      if (matchesTerm(item, term, dict))
        map[item.category] = (map[item.category] ?? 0) + 1;
    }
    return map;
  }, [items, term, dict]);

  const visible = useMemo(() => {
    const indexed = items
      .map((item, index) => ({ item, index }))
      .filter(
        ({ item }) =>
          (!categories.length || categories.includes(item.category)) &&
          matchesTerm(item, term, dict),
      );
    if (order === "latest") return indexed.reverse();
    if (order === "az")
      return indexed.sort((a, b) => a.item.name.localeCompare(b.item.name));
    return shuffled(indexed, seed);
  }, [items, categories, term, dict, order, seed]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    const onSearch = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("hub:search", onSearch);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("hub:search", onSearch);
    };
  }, []);

  return (
    <section id="explorar" aria-label={dict.title} className="hub-explorer">
      <LibToolbar
        dict={dict}
        order={order}
        onOrder={(value) => {
          if (value === "shuffle") setSeed((current) => current + 1);
          setOrder(value);
        }}
        categories={categories}
        counts={counts}
        onToggle={(key) =>
          setCategories((current) =>
            current.includes(key) ? current.filter((k) => k !== key) : [...current, key],
          )
        }
        onAll={() => setCategories([])}
        shown={visible.length}
        total={items.length}
      />
      {visible.length ? (
        <ul
          key={`${order}-${seed}-${categories.join(",")}-${term}`}
          onPointerMove={tilt}
          onPointerLeave={untilt}
          className="hub-grid"
        >
          {visible.map(({ item, index }, position) => (
            <li
              key={item.slug}
              style={{ "--i": Math.min(position, 14) } as React.CSSProperties}
            >
              {children[index]}
            </li>
          ))}
        </ul>
      ) : (
        <div className="hub-empty">
          <p>{dict.empty}</p>
          <button
            type="button"
            onClick={() => {
              setCategories([]);
              setQuery("");
            }}
          >
            {dict.clearAll}
          </button>
        </div>
      )}
      <LibNotch
        shown={visible.length}
        total={items.length}
        label={dict.searchCta}
        onSearch={() => setOpen(true)}
      />
      {open ? (
        <LibPalette
          dict={dict}
          initialQuery={query}
          categories={categories}
          items={items}
          onClose={(value) => {
            setQuery(value);
            setOpen(false);
          }}
        />
      ) : null}
    </section>
  );
}
