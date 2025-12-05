import { NextRequest, NextResponse } from "next/server";
import { locales, defaultLocale, Locale } from "@/i18n";

export function middleware(req: NextRequest) {
    const res = NextResponse.next();
    const hasLangCookie = req.cookies.has("language");
    const hasOverrideCookie = req.cookies.has("languageOverride");

    // Si no hay cookie language se crea en base al idioma del navegador
    if (!hasLangCookie) {
        // Extrae cabecera navegador
        const headerLang = req.headers
            .get("accept-language")
            ?.split(",")[0]
            .split("-")[0];

        // Si no esta soportado usamos idioma por defecto
        const finalLang: Locale = locales.includes(headerLang as Locale)
            ? (headerLang as Locale)
            : defaultLocale;

        res.cookies.set("language", finalLang, {
            path: "/",
            maxAge: 60 * 60 * 24 * 365,
        });
    }

    // Si no existe la coocke Override se crea a 0
    if (!hasOverrideCookie) {
        res.cookies.set("languageOverride", "0", {
            path: "/",
            maxAge: 60 * 60 * 24 * 365,
        });
    }
    return res;
}

export const config = {
    matcher: ["/((?!api|_next|.*\\..*).*)"],
};
