import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import { cookies } from "next/headers";
import { locales, Locale } from "@/i18n";

// Configuración principal de NextAuth
export const authConfig: NextAuthOptions = {
    session: {
        strategy: "jwt",
    },
    providers: [
        CredentialsProvider({
            name: "credentials",
            credentials: {
                email: { label: "Email", type: "text" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    throw new Error("Email y contraseña requeridos.");
                }

                const user = await prisma.user.findUnique({
                    where: { email: credentials.email },
                });

                if (!user) {
                    throw new Error("Usuario no encontrado");
                }

                const isValid = await bcrypt.compare(credentials.password, user.password);

                if (!isValid) {
                    throw new Error("Contraseña incorrecta");
                }

                return {
                    id: Number(user.id),
                    email: user.email,
                    language: user.language,
                };
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = Number(user.id);
                token.language = user.language ?? "es";

                try {
                    const cookieStore = await cookies();
                    const cookieLang = cookieStore.get("language")?.value;
                    const override = cookieStore.get("languageOverride")?.value;

                    // Si el usuario ha cambiado manualmente el idioma (override = 1),
                    // y ese idioma es válido y distinto al guardado en BD,
                    // actualizamos el idioma en la base de datos
                    if (
                        override === "1" &&
                        cookieLang &&
                        locales.includes(cookieLang as Locale) &&
                        cookieLang !== user.language
                    ) {
                        await prisma.user.update({
                            where: { id: Number(user.id) },
                            data: { language: cookieLang as Locale },
                        });
                        token.language = cookieLang;
                    }
                } catch (e) {
                    console.warn("No se pudo acceder a cookies desde JWT callback:", e);
                }
            }

            return token;
        },

        async session({ session, token }) {
            session.user = {
                id: Number(token.id),
                email: session.user?.email ?? "",
                language: token.language ?? "es",
            };
            return session;
        },
    },
    pages: {
        signIn: "/login",
    },
};
