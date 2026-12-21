import type { MetadataRoute } from "next";
import { getPublishedArticles } from "@/lib/content/articles";
import { englishUrl, editions, alternates } from "@/lib/site";

export const dynamic = "force-static";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getPublishedArticles("en");
  const paths = ["", "/special-pages", ...articles.map(a => "/wiki/" + a.frontmatter.slug)];
  return [
    ...editions.flatMap(locale => paths.map(path => {
      const {canonical, languages} = alternates(locale,path);
      return {url:canonical, alternates:{languages}};
    })),
    ...["/privacy-policy","/terms-of-service"].map(path => ({url:englishUrl(path)}))
  ];
}
