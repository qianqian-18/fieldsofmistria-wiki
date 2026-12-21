import { language } from "./i18n/ui";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://fieldsofmistria.blog";

export function absoluteUrl(pathname: string) {
  return new URL(pathname, siteUrl).toString();
}


// Legal documents still share their English edition.
export function englishUrl(suffix = "") {
  return absoluteUrl("/en" + suffix + "/");
}
export function pageMetadata(title: string, suffix: string) {
  return { title: title + " | Fields of Mistria Wiki", alternates: { canonical: englishUrl(suffix) } };
}

export const editions = ["en","ja","fr","ru"];
export function alternates(locale: string, suffix = "") {
  const link = (code:string) => absoluteUrl("/" + code + suffix + "/");
  return {
    canonical: link(language(locale)),
    languages: Object.fromEntries(editions.map(code => [code, link(code)]))
  };
}
