import { DICTIONARIES } from "@/data/i18n";
import { LIBS } from "@/data/libs";
import { shareImages } from "@/lib/share";
import {
  AUTHOR,
  HTML_LANG,
  type Locale,
  REPO_URL,
  SITE_NAME,
  SITE_URL,
  urlFor,
} from "@/lib/site";

export function structuredData(locale: Locale) {
  const images = shareImages(locale);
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
        isAccessibleForFree: true,
        codeRepository: REPO_URL,
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#publisher`,
        name: AUTHOR.name,
        url: AUTHOR.url,
        sameAs: [REPO_URL],
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/riivo-dog.webp`,
        },
      },
      {
        "@type": "CollectionPage",
        "@id": `${url}#collection`,
        name: dict.seo.title,
        url,
        inLanguage: HTML_LANG[locale],
        isPartOf: { "@id": `${SITE_URL}/#website` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: images.og.url,
          width: images.og.width,
          height: images.og.height,
          caption: images.og.alt,
        },
        keywords: dict.seo.keywords.join(", "),
        about: dict.seo.keywords.slice(0, 4).map((name) => ({ "@type": "Thing", name })),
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
