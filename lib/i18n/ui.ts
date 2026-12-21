import labels from "@/content/data/ui.json";
export type Language = keyof typeof labels;
export function language(locale: string): Language {
  return Object.hasOwn(labels, locale) ? locale as Language : "en";
}
export function ui(locale: string) { return labels[language(locale)]; }
export function normalize(text: string) {
  return text.toLowerCase().normalize("NFKC").replace(/ё/g,"е").replace(/œ/g,"oe")
    .normalize("NFD").replace(/[\u0300-\u036f]/g,"").normalize("NFC");
}
