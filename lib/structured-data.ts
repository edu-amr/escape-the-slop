import { DICTIONARIES } from "@/data/i18n";
import { LIBS } from "@/data/libs";
import { AUTHOR, HTML_LANG, type Locale, SITE_NAME, SITE_URL, urlFor } from "@/lib/site";

export function structuredData(locale: Locale) {
  const dict = DICTIONARIES[locale];
  const url = urlFor(locale);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url,
        inLanguage: HTML_LANG[locale],
        description: dict.seo.description,
        publisher: { "@id": `${SITE_URL}/#publisher` },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#publisher`,
        name: AUTHOR.name,
        url: AUTHOR.url,
        logo: `${SITE_URL}/riivo-dog.webp`,
      },
      {
        "@type": "CollectionPage",
        "@id": `${url}#collection`,
        name: dict.seo.title,
        url,
        inLanguage: HTML_LANG[locale],
        isPartOf: { "@id": `${SITE_URL}/#website` },
        primaryImageOfPage: `${url.replace(/\/$/, "")}/opengraph-image`,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: LIBS.length,
          itemListElement: LIBS.map((lib, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: lib.name,
            url: lib.url,
          })),
        },
      },
    ],
  };
}
