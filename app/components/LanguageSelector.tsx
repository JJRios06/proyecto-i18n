/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useState, useEffect } from "react";
import { getSession } from "next-auth/react";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import Flag from "react-world-flags";
import { locales, languageToCountry, Locale } from "@/i18n";
import { setLanguageCookie, setLanguageOverrideCookie } from "@/lib/cookies";

export default function LanguageSelector() {

    const [selectedLang, setSelectedLang] = useState<Locale>(() => {
        const match = typeof document !== "undefined"
            ? document.cookie.match(/language=(\w{2})/)
            : null;

        const lang = match?.[1] as Locale;
        return locales.includes(lang) ? lang : "es";
    });

    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) return null;

    const changeLanguage = async (lang: Locale) => {
        if (!lang) return;

        setLanguageCookie(lang);
        setLanguageOverrideCookie();
        setSelectedLang(lang);

        await fetch("/api/user/language", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ language: lang }),
        }).catch(() => { });

        await getSession();
        window.location.reload();
    };

    return (
        <Menu as="div" className="relative inline-block text-left">
            <MenuButton className="border px-2 py-1 rounded bg-white hover:bg-gray-100">
                <Flag
                    code={languageToCountry[selectedLang]}
                    style={{ width: "1.5rem", height: "1rem" }}
                />
            </MenuButton>

            <MenuItems className="absolute right-0 mt-2 origin-top-right bg-white border border-gray-200 rounded shadow-lg z-50 text-black p-1">
                {locales.map((lang) => (
                    <MenuItem
                        key={lang}
                        as="button"
                        onClick={() => changeLanguage(lang)}
                        className="flex items-center justify-center w-full px-1 py-2 hover:bg-gray-100"
                    >
                        <Flag
                            code={languageToCountry[lang]}
                            style={{ width: "1.5rem", height: "1rem" }}
                        />
                    </MenuItem>
                ))}
            </MenuItems>
        </Menu>
    );
}