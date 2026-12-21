import { Suspense } from "react";
import { Directory, Results } from "@/components/wiki/Directory";
import { ui } from "@/lib/i18n/ui";
import { alternates } from "@/lib/site";
import people from "@/content/data/characters.json";
import { notFound } from "next/navigation";
import { getPublishedArticles } from "@/lib/content/articles";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale } from "@/lib/i18n/config";

export async function generateMetadata({params}:{params:Promise<{locale:string}>}) {
  const {locale} = await params;
  return {title:ui(locale).all+" | Fields of Mistria",description:ui(locale).search,alternates:alternates(locale,"/special-pages")};
}
export default async function SpecialPages({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = getDictionary(locale);
  const articles = await getPublishedArticles(locale);
  const guides = articles.map(({frontmatter: f, content}) => ({
    href: `/${locale}/wiki/${f.slug}/`, title:f.title, description:f.description,
    text:[f.title, f.description, content, f.slug === "fields-of-mistria-characters"
      ? people.map(p => [p.name,p.season,p.gift,p.loved,p.hated,...Object.values(p.translations).flatMap(v => Object.values(v))].join(" ")).join(" ") : ""].join(" ").toLowerCase()
  }));
  return <article className="article-page"><h1 lang={locale}>{dictionary.specialPages}</h1>
    <p>{ui(locale).search}</p>
    <Suspense fallback={<Results locale={locale} guides={guides} />}><Directory locale={locale} guides={guides} /></Suspense>
  </article>;
}
