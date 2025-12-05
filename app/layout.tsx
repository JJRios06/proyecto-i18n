import "./globals.css";
import { ReactNode } from "react";
import { getServerSession } from "next-auth";
import { authConfig } from "@/auth.config";
import { NextIntlClientProvider } from "next-intl";
import SessionProvider from "./providers/SessionProvider";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { cookies, headers } from "next/headers";

import { detectUserLanguage } from "@/lib/i18nManager";

export const metadata = {
  title: "Proyecto I18n",
  description: "Internacionalización con Next.js",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const session = await getServerSession(authConfig);
  const { locale, messages } = await detectUserLanguage();

  const cookieStore = await cookies();
  const cookieLang = cookieStore.get("language")?.value;
  const overrideCookie = cookieStore.get("languageOverride")?.value;
  const headerList = await headers();
  const acceptLanguage = headerList.get("accept-language");

  return (
    <html lang={locale}>
      <body className="min-h-screen flex flex-col">
        <SessionProvider>
          <NextIntlClientProvider locale={locale} messages={messages}>
            {/* HEADER */}
            <Header />

            <div className="bg-foreground/10 rounded-md absolute top-[4em] left-0 m-4 w-fit p-2 text-lg">
              <p className="font-semibold">Debug info:</p>
              <p>Locale: <strong>{locale}</strong></p>
              <p>Cookie lenguage: <strong>{cookieLang ?? "No definida"}</strong></p>
              <p>Cookie Override: <strong>{overrideCookie ?? "No definida"}</strong></p>
              <p>Cabecera Accept-Language: <strong>{acceptLanguage ?? "No disponible"}</strong></p>
              <p className="mt-2">Session:</p>
              <pre className="max-w-[300px] overflow-x-auto whitespace-pre-wrap">
                {JSON.stringify(session, null, 2)}
              </pre>
            </div>

            {/* CONTENIDO */}
            <main className="flex-1 max-w-5xl mx-auto w-full p-6">
              {children}
            </main>

            {/* FOOTER */}
            <Footer />
          </NextIntlClientProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
