import { Button } from "@/components/button";
import { MeshGradient } from "@/components/dithercn/mesh-gradient";
import { Hero } from "@/components/hero";
import { LibCard } from "@/components/lib-card";
import { LibExplorer } from "@/components/lib-explorer";
import { MascotDock } from "@/components/mascot-dock";
import { Reveal } from "@/components/reveal";
import { SearchTrigger } from "@/components/search-trigger";
import { SwapIcon } from "@/components/swap-icon";
import { DICTIONARIES } from "@/data/i18n";
import { hostOf, LIBS } from "@/data/libs";
import { AUTHOR, type Locale, REPO_URL, SITE_NAME } from "@/lib/site";
import { structuredData } from "@/lib/structured-data";

const BANNER_PALETTE = ["#06283a", "#0b7285", "#2fd0b0", "#2fd0b0", "#e9fff8"] as const;

export function HubPage({ locale }: { locale: Locale }) {
  const dict = DICTIONARIES[locale];
  const submitUrl = `${REPO_URL}/issues/new`;
  return (
    <div className="hub">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData(locale)).replace(/</g, "\\u003c"),
        }}
      />
      <Reveal />
      <MascotDock />
      <Hero locale={locale} dict={dict} />

      <section className="g-section g-overview" data-reveal>
        <p className="g-eyebrow">{dict.kicker}</p>
        <p className="g-lede">{dict.lede}</p>
        <div className="g-cta">
          <Button variant="solid" size="lg" href="#explorar">
            {dict.explore}
            <SwapIcon name="arrow-right" size={16} />
          </Button>
          <SearchTrigger label={dict.searchCta} />
        </div>
      </section>

      <main>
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

      <section className="g-banner">
        <MeshGradient
          className="g-banner-bg"
          palette={BANNER_PALETTE}
          blobs={3}
          size={0.9}
          cell={5}
          speed={0.4}
          fps={20}
        />
        <div className="g-banner-shade" aria-hidden="true" />
        <h2 data-reveal>{dict.submit}</h2>
        <div className="g-cta" style={{ marginTop: 0 }} data-reveal>
          <Button variant="solid" size="lg" href={submitUrl}>
            {dict.github}
            <SwapIcon name="arrow-right-up" size={16} dy={-1} />
          </Button>
        </div>
      </section>

      <footer className="g-footer" aria-label={SITE_NAME}>
        <a className="g-pager" href={REPO_URL} target="_blank" rel="noopener">
          <span className="g-pager-title">
            <i>01</i>
            <b>{dict.github}</b>
          </span>
          <SwapIcon name="arrow-right-up" size={18} dy={-1} />
        </a>
        <a className="g-pager" href={submitUrl} target="_blank" rel="noopener">
          <span className="g-pager-title">
            <i>02</i>
            <b>{dict.submit}</b>
          </span>
          <SwapIcon name="arrow-right-up" size={18} dy={-1} />
        </a>
      </footer>
      <div className="g-legal">
        <span>{SITE_NAME}</span>
        <a className="g-legal-by" href={AUTHOR.url} target="_blank" rel="noopener">
          {dict.madeBy}
          <img src="/riivo-dog.webp" alt="" width={20} height={20} />
          {AUTHOR.name}
        </a>
      </div>
    </div>
  );
}
