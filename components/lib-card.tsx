import { existsSync } from "node:fs";
import { join } from "node:path";

import Image from "next/image";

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
      className="g-card"
    >
      <div className="g-card-tile">
        {hasPreview ? (
          <Image
            src={`/previews/${lib.slug}.jpg`}
            alt={`${dict.preview} ${lib.name}`}
            fill
            sizes="(min-width: 1600px) 25vw, (min-width: 1100px) 33vw, (min-width: 640px) 50vw, 100vw"
            quality={70}
            draggable={false}
          />
        ) : (
          <div className="g-card-empty">
            <p>{lib.name}</p>
            <span>{dict.noPreview}</span>
          </div>
        )}
        <span className="g-follow g-liquid" aria-hidden="true">
          {dict.open}
          <Icon name="arrow-right-up" size={14} />
        </span>
        <span className="g-card-go g-liquid" aria-hidden="true">
          <Icon name="arrow-right-up" size={16} />
        </span>
      </div>
      <div className="g-card-row">
        <img
          src={`https://www.google.com/s2/favicons?domain=${host}&sz=32`}
          alt=""
          width={16}
          height={16}
          loading="lazy"
          decoding="async"
        />
        <h2>{lib.name}</h2>
      </div>
      <p className="g-card-cat">{dict.categories[lib.category]}</p>
    </a>
  );
}
