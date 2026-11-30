import "server-only";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { hasLocale, type Locale } from "@/lib/i18n";

const dictionaries = {
  es: () => import("./dictionaries/es").then((m) => m.default),
  en: () => import("./dictionaries/en").then((m) => m.default),
};

export type { Dictionary } from "./dictionaries/es";

/** Lee el idioma de la URL (/es o /en) y devuelve sus textos. */
export async function getDictionary() {
  const locale = await lang();
  if (!hasLocale(locale)) notFound();
  return { locale: locale as Locale, t: await dictionaries[locale]() };
}
