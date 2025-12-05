"use client";

import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations("home");

  return (
    <section className="text-center space-y-6">
      <h2 className="text-3xl font-bold">{t("title")}</h2>
      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        {t("button")}
      </button>
    </section>
  );
}