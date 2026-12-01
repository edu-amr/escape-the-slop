import type { Dictionary } from "@/data/i18n";
import type { CategoryKey } from "@/data/libs";

export type LibItem = {
  slug: string;
  name: string;
  category: CategoryKey;
  url: string;
  host: string;
};

export function matchesTerm(item: LibItem, term: string, dict: Dictionary) {
  return (
    !term ||
    item.name.toLowerCase().includes(term) ||
    item.host.toLowerCase().includes(term) ||
    dict.categories[item.category].toLowerCase().includes(term)
  );
}
