import { language, ui } from "@/lib/i18n/ui";
import { getPublishedArticles } from "@/lib/content/articles";
import Link from "next/link";
import { notFound } from "next/navigation";
import homeData from "@/content/data/home.json";

import { isLocale } from "@/lib/i18n/config";

export default async function LocaleHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  if (language(locale) !== "en") {
    const t = ui(locale);
    const articles = await getPublishedArticles(locale);
    return <>
      <section className="welcome-banner">
        <p className="eyebrow">{t.guide}</p><h1>Fields of Mistria</h1>
        <p className="hero-copy">{t.about}</p>
        <div className="hero-actions">
          <Link href={`/${locale}/wiki/fields-of-mistria-characters/`}>{t.people}</Link>
          <Link href={`/${locale}/wiki/beginner-guide/`}>{t.start}</Link>
          <Link href={`/${locale}/special-pages/`}>{t.all}</Link>
        </div>
      </section>
      <div className="special-grid">{articles.map(({frontmatter:f}) =>
        <section key={f.slug}><h2><Link href={`/${locale}/wiki/${f.slug}/`}>{f.keyword}</Link></h2><p>{f.description}</p></section>)}</div>
    </>;
  }
  const { hero, start, aboutGame, finalCta } = homeData.home;
  return (
    <>
      <section className="welcome-banner">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1>{hero.title}</h1>
        <p className="hero-copy">{hero.description}</p>
        <div className="hero-actions"><Link href={`/${locale}/wiki/beginner-guide`}>{hero.primaryCta}</Link><Link href={`/${locale}/wiki/fields-of-mistria-characters`}>{hero.secondaryCta}</Link><Link href={`/${locale}/special-pages`}>{hero.tertiaryCta}</Link></div>
        <ul className="stat-ribbon">{hero.stats.map((stat) => <li key={stat}>{stat}</li>)}</ul>
      </section>
      <div className="home-grid">
        <section className="wiki-panel start-panel"><header><span>{start.eyebrow}</span><h2>{start.title}</h2></header><div className="guide-list">{start.cards.map((card) => <article key={card.number}><b>{card.number}</b><div><h3><Link href={`/${locale}/wiki/${card.slug}/`}>{card.title}</Link></h3><p>{card.description}</p></div></article>)}</div></section>
        <section className="wiki-panel about-panel"><header><h2>{aboutGame.title}</h2></header>{aboutGame.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<dl>{aboutGame.stats.map((stat) => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}</dl></section>
      </div>
      <section className="final-callout"><h2>{finalCta.title}</h2><p>{finalCta.description}</p><div><Link href={`/${locale}/wiki/beginner-guide`}>{finalCta.primary}</Link><a href="https://store.steampowered.com/app/2142790/Fields_of_Mistria/">{finalCta.secondary}</a></div></section>
    </>
  );
}
