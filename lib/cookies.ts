export function setLanguageCookie(lang: string) {
    document.cookie = `language=${lang}; path=/; max-age=31536000`;
}

export function setLanguageOverrideCookie() {
    document.cookie = `languageOverride=1; path=/; max-age=31536000`;
}