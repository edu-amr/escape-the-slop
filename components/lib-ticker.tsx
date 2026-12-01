import { existsSync } from "node:fs";
import { join } from "node:path";

import { Badge } from "@/components/badge";
import { Icon } from "@/components/icon";
import type { Dictionary } from "@/data/i18n";
import { LIBS } from "@/data/libs";

export function LibTicker({ dict }: { dict: Dictionary }) {
  const picks = LIBS.filter((lib) =>
    existsSync(join(process.cwd(), "public", "previews", `${lib.slug}.jpg`)),
  )
    .slice(-20)
    .reverse();
  return (
    <div className="hub-ticker">
      <div className="hub-ticker-track">
        {[...picks, ...picks].map((lib, index) => (
          <a
            key={`${lib.slug}-${index}`}
            href={lib.url}
            target="_blank"
            rel="noopener"
            tabIndex={index >= picks.length ? -1 : undefined}
            aria-hidden={index >= picks.length ? true : undefined}
            className="hub-tick"
          >
            <span className="hub-tick-shot">
              <img
                src={`/previews/${lib.slug}.jpg`}
                alt=""
                width={160}
                height={125}
                loading="lazy"
              />
            </span>
            <span className="hub-tick-meta">
              <b>{lib.name}</b>
              <Badge>{dict.categories[lib.category]}</Badge>
            </span>
            <Icon name="arrow-right-up" size={16} />
          </a>
        ))}
      </div>
    </div>
  );
}
