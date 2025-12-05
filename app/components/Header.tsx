"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import LanguageSelector from "./LanguageSelector";

export default function Header() {
    const t = useTranslations("layout");
    const { data: session } = useSession();

    return (
        <header className="w-full p-4 border-b bg-black text-white">
            <nav className="max-w-5xl mx-auto flex justify-between items-center">
                <h1 className="text-xl font-bold">{t("title")}</h1>

                <div className="flex gap-4 items-center">
                    <Link href="/">{t("nav.home")}</Link>

                    {session ? (
                        <>
                            <button
                                onClick={() => signOut({ callbackUrl: "/" })}
                                className="hover:underline"
                            >
                                {t("nav.logout")}
                            </button>
                        </>
                    ) : (
                        <>
                            <Link href="/login" className="hover:underline">{t("nav.login")}</Link>
                            <Link href="/register" className="hover:underline">{t("nav.register")}</Link>
                        </>
                    )}

                    <LanguageSelector />
                </div>
            </nav>
        </header>
    );
}