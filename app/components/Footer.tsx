"use client";

import { useTranslations } from "next-intl";

export default function Footer() {
    const t = useTranslations("layout");

    return (
        <footer className="w-full p-4 border-t bg-black text-center">
            {t("footer")}
        </footer>
    );
}