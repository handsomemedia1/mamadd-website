"use client";

import {
    createContext,
    useEffect,
    useCallback,
    useSyncExternalStore,
    type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { isDutchPath } from "@/lib/routes";
import { translations, type Locale } from "./translations";

interface LanguageContextValue {
    language: Locale;
    setLanguage: (lang: Locale) => void;
    t: (key: string) => string;
}

export const LanguageContext = createContext<LanguageContextValue>({
    language: "en",
    setLanguage: () => { },
    t: (key: string) => key,
});

const STORAGE_KEY = "mama-dds-lang";

// The visitor's own choice, kept in the browser. `chosen` covers browsers that block storage.
let chosen: Locale | null = null;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
}

function readChoice(): Locale {
    if (chosen) return chosen;
    try {
        return localStorage.getItem(STORAGE_KEY) === "nl" ? "nl" : "en";
    } catch {
        return "en";
    }
}

export function LanguageProvider({
    children,
}: {
    children: ReactNode;
}) {
    const pathname = usePathname();
    const choice = useSyncExternalStore(subscribe, readChoice, () => "en" as Locale);
    // A /nl address is always Dutch, whatever was chosen before.
    const language: Locale = isDutchPath(pathname) ? "nl" : choice;

    useEffect(() => {
        document.documentElement.lang = pathname?.startsWith("/de/") ? "de" : language;
    }, [language, pathname]);

    const setLanguage = useCallback((lang: Locale) => {
        chosen = lang;
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch {
            // localStorage not available
        }
        listeners.forEach((listener) => listener());
    }, []);

    const t = useCallback(
        (key: string): string => {
            return translations[language]?.[key] ?? translations.en[key] ?? key;
        },
        [language]
    );

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}
