import { Characters } from "@/components/wiki/Characters";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getArticle } from "@/lib/content/articles";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale } from "@/lib/i18n/config";
import { locales } from "@/lib/i18n/config";
import { alternates } from "@/lib/site";
import { getPublishedArticles } from "@/lib/content/articles";

export async function generateStaticParams() {
  const articles = await getPublishedArticles("en");
  return locales.flatMap((locale) => articles.map((article) => ({ locale, slug: article.frontmatter.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const article = await getArticle(locale, slug);
  return article ? {
    title: article.frontmatter.title,
    description: article.frontmatter.description,
    alternates: alternates(locale, "/wiki/" + slug),
  } : {};
}

export default async function ArticlePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const article = await getArticle(locale, slug);
  if (!article) notFound();
  const dictionary = getDictionary(locale);
  return <article className="article-page"><header className="article-heading"><p lang={locale}>{dictionary.article}</p><h1>{article.frontmatter.title}</h1><span>{article.frontmatter.category}</span></header>{slug === "fields-of-mistria-characters" && <Characters locale={locale} />}<div className="mdx-content"><MDXRemote source={article.content} /></div><section className="article-sources"><h2>{dictionary.sources}</h2><ul>{article.frontmatter.sources.map((source) => <li key={source}><a href={source}>{new URL(source).hostname}</a></li>)}</ul></section></article>;
}
