export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];

// El público principal lee en inglés: español solo si el navegador lo prefiere.
export const defaultLocale: Locale = "en";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Etiqueta BCP 47 para Intl (fechas y números). */
export const intlLocale: Record<Locale, string> = { en: "en-US", es: "es-AR" };
