"use client";

import { Button } from "@/components/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/dropdown-menu";
import { Icon } from "@/components/icon";
import type { Dictionary } from "@/data/i18n";
import { HTML_LANG, type Locale, LOCALES, pathFor, SWITCH_LABEL } from "@/lib/site";

const FLAG: Record<Locale, string> = {
  "pt-br": "/flags/br.svg",
  en: "/flags/us.svg",
  fr: "/flags/fr.svg",
  es: "/flags/es.svg",
};

const NAME: Record<Locale, string> = {
  "pt-br": "Português (Brasil)",
  en: "English",
  fr: "Français",
  es: "Español",
};

function Flag({ locale }: { locale: Locale }) {
  return (
    <img
      src={FLAG[locale]}
      alt=""
      width={20}
      height={15}
      draggable={false}
      className="h-[15px] w-5 max-w-none shrink-0 rounded-[3px] object-cover inset-ring-[0.5px] inset-ring-ink/15"
    />
  );
}

export function LangSwitch({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="glass"
          size="lg"
          aria-label={`${dict.language}: ${NAME[locale]}`}
        >
          <Flag locale={locale} />
          <span>{SWITCH_LABEL[locale]}</span>
          <Icon name="chevron-down" size={14} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-48">
        {LOCALES.map((item) => (
          <DropdownMenuItem key={item} asChild>
            <a
              href={pathFor(item)}
              hrefLang={HTML_LANG[item]}
              lang={HTML_LANG[item]}
              aria-current={item === locale ? "true" : undefined}
              className="flex items-center gap-2.5"
            >
              <Flag locale={item} />
              <span className="flex-1">{NAME[item]}</span>
              {item === locale ? <Icon name="check" size={14} /> : null}
            </a>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
