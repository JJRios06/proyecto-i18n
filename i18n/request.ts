import { getRequestConfig } from "next-intl/server";
import { detectUserLanguage } from "@/lib/i18nManager";

export default getRequestConfig(async () => {
    const { locale, messages } = await detectUserLanguage();
    return { locale, messages };
});