// IDIOMAS SOPORTADOS
export const locales = ["es", "en", "fr"] as const;
export const defaultLocale = "es";

export type Locale = (typeof locales)[number];

// Mapeo para mostrar banderas según idioma
export const languageToCountry: Record<Locale, string> = {
    es: "ES",
    en: "US",
    fr: "FR",
};