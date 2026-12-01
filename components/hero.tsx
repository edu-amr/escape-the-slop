import Image from "next/image";

import { DitherButton } from "@/components/dither-button";
import { GithubLink } from "@/components/github-link";
import { LangSwitch } from "@/components/lang-switch";
import { SearchTrigger } from "@/components/search-trigger";
import { StatusDot } from "@/components/status-dot";
import type { Dictionary } from "@/data/i18n";
import { LIBS } from "@/data/libs";
import { AUTHOR, type Locale, REPO_URL } from "@/lib/site";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section className="hub-hero">
      <Image
        src="/hero.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="hub-hero-img"
      />
      <div className="hub-hero-tint" aria-hidden="true" />
      <div className="hub-hero-frame">
        <header className="hub-hero-bar">
          <a href={AUTHOR.url} target="_blank" rel="noopener" className="hub-by">
            <img src="/riivo-dog.webp" alt="" width={96} height={96} />
            <span>
              {dict.by}: <strong>riivo</strong>
            </span>
          </a>
          <div className="hub-hero-actions">
            <GithubLink label={dict.github} />
            <LangSwitch locale={locale} dict={dict} />
            <DitherButton
              quiet
              arrow={false}
              href={`${REPO_URL}/issues/new`}
              className="hub-submit"
            >
              {dict.submit}
            </DitherButton>
          </div>
        </header>
        <div className="hub-hero-body">
          <StatusDot className="hub-kicker">
            <b>{LIBS.length}</b> {dict.kicker}
          </StatusDot>
          <h1>{dict.title}</h1>
          <p className="hub-lede">{dict.lede}</p>
          <div className="hub-hero-cta">
            <DitherButton href="#explorar" className="hub-cta-main">
              {dict.explore}
            </DitherButton>
            <SearchTrigger label={dict.searchCta} />
          </div>
        </div>
      </div>
    </section>
  );
}
