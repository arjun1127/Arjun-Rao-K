"use client";

import { createContext, useCallback, useContext, useSyncExternalStore, type ReactNode } from "react";
import type { Lang } from "./translations";

interface LangContextValue {
    lang: Lang;
    toggleLang: () => void;
    setLang: (lang: Lang) => void;
}

const LangContext = createContext<LangContextValue>({
    lang: "en",
    toggleLang: () => {},
    setLang: () => {},
});

const STORAGE_KEY = "portfolio-lang";
const LANG_EVENT = "portfolio-lang-change";

function subscribe(callback: () => void): () => void {
    window.addEventListener("storage", callback);
    window.addEventListener(LANG_EVENT, callback);
    return () => {
        window.removeEventListener("storage", callback);
        window.removeEventListener(LANG_EVENT, callback);
    };
}

function getSnapshot(): Lang {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored === "ja" || stored === "en") {
            return stored;
        }
    } catch {
        /* no storage */
    }
    return "en";
}

function getServerSnapshot(): Lang {
    return "en";
}

export function LangProvider({ children }: { children: ReactNode }) {
    const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    const setLang = useCallback((next: Lang) => {
        try {
            localStorage.setItem(STORAGE_KEY, next);
            window.dispatchEvent(new Event(LANG_EVENT));
        } catch {
            /* no storage */
        }
    }, []);

    const toggleLang = useCallback(() => {
        setLang(lang === "en" ? "ja" : "en");
    }, [lang, setLang]);

    return (
        <LangContext.Provider value={{ lang, toggleLang, setLang }}>
            {children}
        </LangContext.Provider>
    );
}

export function useLang(): LangContextValue {
    return useContext(LangContext);
}
