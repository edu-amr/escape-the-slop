import { DICTIONARIES } from "@/data/i18n";
import { type Locale, SITE_NAME, urlFor } from "@/lib/site";

export const OG_SIZE = { width: 1200, height: 630 };
export const TWITTER_SIZE = { width: 1200, height: 600 };
export const SQUARE_SIZE = { width: 1200, height: 1200 };

export function shareImages(locale: Locale) {
  const { headline, subtitle } = DICTIONARIES[locale].share;
  const base = urlFor(locale).replace(/\/$/, "");
  const image = (path: string, size: typeof OG_SIZE) => ({
    url: `${base}/${path}`,
    ...size,
    alt: `${SITE_NAME} by riivo — ${headline}. ${subtitle}`,
    type: "image/png",
  });
  return {
    og: image("opengraph-image", OG_SIZE),
    square: image("square-image", SQUARE_SIZE),
    twitter: image("twitter-image", TWITTER_SIZE),
  };
}
