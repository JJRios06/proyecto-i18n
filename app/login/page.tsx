"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useTranslations } from "next-intl";

export default function LoginPage() {
    const t = useTranslations("login");

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault();

        const res = await signIn("credentials", {
            redirect: false,
            email,
            password
        });

        if (res?.error) {
            setError(t("error"));
        } else {
            try {
                // Esperamos a que se guarde bien la sesión antes de continuar
                await new Promise((resolve) => setTimeout(resolve, 500));

                // Obtenemos la sesión desde la API
                const sessionRes = await fetch("/api/auth/session");
                const session = await sessionRes.json();

                const sessionLang = session?.user?.language;
                const cookieLang = document.cookie
                    .split("; ")
                    .find((row) => row.startsWith("language="))
                    ?.split("=")[1];

                if (sessionLang && cookieLang !== sessionLang) {
                    // Actualizamos la cookie con el idioma de la BD
                    document.cookie = `language=${sessionLang}; path=/; max-age=31536000`;
                }

                window.location.href = "/";

            } catch (err) {
                console.error("Error comprobando idioma tras login:", err);
                window.location.href = "/";
            }
        }
    }

    return (
        <main className="p-6 max-w-md mx-auto">
            <h1 className="text-2xl font-bold mb-4">{t("title")}</h1>

            <form onSubmit={handleLogin} className="flex flex-col gap-4">
                <input
                    type="email"
                    placeholder={t("email")}
                    className="border p-2"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder={t("password")}
                    className="border p-2"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {error && <p className="text-red-600">{error}</p>}

                <button className="bg-blue-600 text-white px-4 py-2 rounded">
                    {t("button")}
                </button>
            </form>
        </main>
    );
}
