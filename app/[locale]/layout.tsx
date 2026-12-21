import { notFound } from "next/navigation";
import { WikiShell } from "@/components/wiki/WikiShell";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isLocale, locales } from "@/lib/i18n/config";
import type { Metadata } from "next";
import "../globals.css";
import { language, ui } from "@/lib/i18n/ui";
import { alternates } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title:"Fields of Mistria | " + ui(locale).guide, description:ui(locale).about, alternates:alternates(locale) };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <html lang={language(locale)}><body><WikiShell locale={locale} dictionary={getDictionary(locale)}>{children}</WikiShell></body></html>;
}
