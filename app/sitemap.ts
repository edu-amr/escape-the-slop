import type { MetadataRoute } from "next";

import { HTML_LANG, LOCALES, urlFor } from "@/lib/site";

// data estável: muda só quando o conteúdo muda, não a cada requisição
const LAST_MODIFIED = new Date(process.env.NEXT_PUBLIC_LAST_MODIFIED ?? "2026-12-15");

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries([
    ...LOCALES.map((locale) => [HTML_LANG[locale], urlFor(locale)]),
    ["x-default", urlFor("pt-br")],
  ]);
  return LOCALES.map((locale) => ({
    url: urlFor(locale),
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: locale === "pt-br" ? 1 : 0.8,
    alternates: { languages },
  }));
}
