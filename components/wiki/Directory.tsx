"use client";
import { normalize, ui } from "@/lib/i18n/ui";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export type Guide = {href:string; title:string; description:string; text:string};
export function Results({ locale, guides, query = "" }: {locale:string; guides: Guide[]; query?: string}) {
  const t = ui(locale);
  const words = normalize(query).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const matches = guides.filter(g => !query || (words.length > 0 && words.every(w => {
    const text = normalize(g.text);
    return /[ぁ-ヿ一-龯]/u.test(w) ? text.includes(w) : text.split(/[^\p{L}\p{N}]+/u).some(token => token.startsWith(w));
  })));
  return <>
    {query && <p role="status">{t.results} ({matches.length}) “{query}” · <a href="./">{t.clear}</a></p>}
    {!matches.length && <p>{t.none}</p>}
    <div className="special-grid">{matches.map(g => <section key={g.href}>
      <h2><Link href={g.href}>{g.title}</Link></h2><p>{g.description}</p>
    </section>)}</div>
  </>;
}
export function Directory({guides,locale}:{locale:string;guides: Guide[]}) {
  const params = useSearchParams();
  return <Results locale={locale} guides={guides} query={params.get("q")?.trim()} />;
}
