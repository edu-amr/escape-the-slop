import { Hero } from "@/components/hero";
import { LibCard } from "@/components/lib-card";
import { LibExplorer } from "@/components/lib-explorer";
import { LibTicker } from "@/components/lib-ticker";
import { SiteFooter } from "@/components/site-footer";
import { DICTIONARIES } from "@/data/i18n";
import { hostOf, LIBS } from "@/data/libs";
import type { Locale } from "@/lib/site";
import { structuredData } from "@/lib/structured-data";

export function HubPage({ locale }: { locale: Locale }) {
  const dict = DICTIONARIES[locale];
  return (
    <div className="hub">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData(locale)).replace(/</g, "\\u003c"),
        }}
      />
      <Hero locale={locale} dict={dict} />
      <LibTicker dict={dict} />
      <main className="hub-frame">
        <LibExplorer
          dict={dict}
          items={LIBS.map(({ slug, name, category, url }) => ({
            slug,
            name,
            category,
            url,
            host: hostOf(url),
          }))}
        >
          {LIBS.map((lib) => (
            <LibCard key={lib.slug} lib={lib} dict={dict} />
          ))}
        </LibExplorer>
      </main>
      <SiteFooter />
    </div>
  );
}
