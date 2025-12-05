import { auth } from "@/auth";
import type { Messages } from "next-intl";
import { cookies, headers } from "next/headers";
import { locales, defaultLocale, Locale } from "@/i18n";

// Función principal para detectar el idioma que se usará en la web
export async function detectUserLanguage(): Promise<{
    locale: Locale;
    messages: Messages;
}> {
    // Obtenemos la sesion, cookies y cabecera
    const session = await auth();
    const cookieStore = await cookies();
    const cookieLang = cookieStore.get("language")?.value;
    const headerList = await headers();
    const acceptLanguage = headerList.get("accept-language");

    // Si el usuario esta logueado, se usa su idioma guardado en BD
    if (session?.user?.language && locales.includes(session.user.language as Locale)) {
        // Si la cookie existe y tiene un valor distinto se prioriza la cookie
        if (
            cookieLang &&
            locales.includes(cookieLang as Locale) &&
            cookieLang !== session.user.language
        ) {
            return {
                locale: cookieLang as Locale,
                messages: (await import(`@/messages/${cookieLang}.json`)).default,
            };
        }
        // Si no hay cookie o coincide con la BD, usamos el idioma de la base de datos
        return {
            locale: session.user.language as Locale,
            messages: (await import(`@/messages/${session.user.language}.json`)).default,
        };
    }

    // Si no esta logueado o no tiene idioma se usa la cookie language
    if (cookieLang && locales.includes(cookieLang as Locale)) {
        return {
            locale: cookieLang as Locale,
            messages: (await import(`@/messages/${cookieLang}.json`)).default,
        };
    }

    // Si tampoco hay cookie, se usa el idioma de la cabecera del navegador
    const headerLang = acceptLanguage?.split(",")[0]?.split("-")[0];

    // Si el idioma del navegador no esta soportado se usa el idioma por defecto
    const fallbackLang = locales.includes(headerLang as Locale)
        ? (headerLang as Locale)
        : defaultLocale;

    return {
        locale: fallbackLang,
        messages: (await import(`@/messages/${fallbackLang}.json`)).default,
    };
}