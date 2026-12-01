import { existsSync } from "node:fs";
import { join } from "node:path";

import { Badge } from "@/components/badge";
import { Icon } from "@/components/icon";
import type { Dictionary } from "@/data/i18n";
import { hostOf, type Lib } from "@/data/libs";

export function LibCard({ lib, dict }: { lib: Lib; dict: Dictionary }) {
  const host = hostOf(lib.url);
  const hasPreview = existsSync(
    join(process.cwd(), "public", "previews", `${lib.slug}.jpg`),
  );

  return (
    <a
      href={lib.url}
      target="_blank"
      rel="noopener"
      aria-label={`${lib.name} (${dict.newTab})`}
      className="hub-card"
    >
      <div className="hub-card-shot">
        {hasPreview ? (
          <img
            src={`/previews/${lib.slug}.jpg`}
            alt={`${dict.preview} ${lib.name}`}
            width={1280}
            height={1000}
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        ) : (
          <div className="hub-card-empty">
            <p>{lib.name}</p>
            <span>{dict.noPreview}</span>
          </div>
        )}
      </div>
      <div className="hub-card-row">
        <img
          src={`https://www.google.com/s2/favicons?domain=${host}&sz=32`}
          alt=""
          width={18}
          height={18}
          loading="lazy"
          decoding="async"
        />
        <h2>{lib.name}</h2>
        <Badge className="hub-card-cat">{dict.categories[lib.category]}</Badge>
        <span className="hub-card-go">
          <Icon name="arrow-right-up" size={14} />
        </span>
      </div>
    </a>
  );
}
