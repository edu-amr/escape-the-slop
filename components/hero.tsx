import { Button } from "@/components/button";
import { DitherGlow } from "@/components/dithercn/dither-glow";
import { MeshGradient } from "@/components/dithercn/mesh-gradient";
import { GithubLink } from "@/components/github-link";
import { LangSwitch } from "@/components/lang-switch";
import type { Dictionary } from "@/data/i18n";
import { AUTHOR, type Locale, REPO_URL } from "@/lib/site";

/** Lagoa à noite: azul-noite → turquesa → verde-água → luar prateado. */
const HERO_PALETTE = ["#020a12", "#06283a", "#0b7285", "#2fd0b0", "#e9fff8"] as const;

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const words = dict.title.split(" ");
  return (
    <section className="g-hero">
      <MeshGradient
        className="g-hero-bg"
        palette={HERO_PALETTE}
        blobs={4}
        size={0.75}
        cell={5}
        speed={0.5}
        fps={20}
      />
      <DitherGlow
        className="g-hero-moon"
        position={[0.82, -0.12]}
        radius={0.42}
        intensity={0.85}
        palette={["#000000", "#9fe8d8", "#e9fff8"]}
        cell={5}
        speed={0.6}
        fps={20}
      />
      <div className="g-hero-shade" aria-hidden="true" />
      <header className="g-bar">
        <a href={AUTHOR.url} target="_blank" rel="noopener" className="g-brand">
          <img src="/riivo-dog.webp" alt="" width={56} height={56} />
          <span>
            <span className="g-brand-name">{dict.title}</span>
            <span className="g-brand-sub">
              {dict.by} {AUTHOR.name}
            </span>
          </span>
        </a>
        <div className="g-actions">
          <GithubLink label={dict.github} />
          <LangSwitch locale={locale} dict={dict} />
          <Button
            variant="solid"
            size="lg"
            href={`${REPO_URL}/issues/new`}
            className="max-sm:hidden"
          >
            {dict.submit}
          </Button>
        </div>
      </header>
      <h1 className="g-title" aria-label={dict.title}>
        {words.map((word, index) => (
          <span key={`${word}-${index}`} aria-hidden="true">
            <span className="g-word" style={{ "--w": index } as React.CSSProperties}>
              <span className="g-word-in">{word}</span>
            </span>
            {index < words.length - 1 ? " " : null}
          </span>
        ))}
      </h1>
    </section>
  );
}
