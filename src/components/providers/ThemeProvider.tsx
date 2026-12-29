"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import { getAutoThemeForWita, type ThemeMode } from "@/lib/time";

export type { ThemeMode };

interface ThemeContextValue {
    theme: ThemeMode;
    isNight: boolean;
    toggleTheme: () => void;
    setTheme: (mode: ThemeMode) => void;
}

const STORAGE_KEY = "kedai-atap-theme";
const THEME_EVENT = "kedai-atap-theme-change";

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function getThemeSnapshot(): ThemeMode {
    try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved === "day" || saved === "night") {
            return saved;
        }
    } catch {
        // Ignore localStorage access errors in restricted environments.
    }
    return getAutoThemeForWita();
}

function getServerThemeSnapshot(): ThemeMode {
    return "day";
}

function subscribeTheme(callback: () => void): () => void {
    window.addEventListener("storage", callback);
    window.addEventListener(THEME_EVENT, callback);
    return () => {
        window.removeEventListener("storage", callback);
        window.removeEventListener(THEME_EVENT, callback);
    };
}

interface ThemeProviderProps {
    children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
    const theme = useSyncExternalStore(
        subscribeTheme,
        getThemeSnapshot,
        getServerThemeSnapshot
    );

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
    }, [theme]);

    const setTheme = useCallback((mode: ThemeMode) => {
        document.documentElement.setAttribute("data-theme", mode);
        try {
            window.localStorage.setItem(STORAGE_KEY, mode);
        } catch {
            // Ignore localStorage write errors.
        }
        window.dispatchEvent(new Event(THEME_EVENT));
    }, []);

    const toggleTheme = useCallback(() => {
        const current = getThemeSnapshot();
        const next: ThemeMode = current === "day" ? "night" : "day";
        setTheme(next);
    }, [setTheme]);

    return (
        <ThemeContext.Provider
            value={{
                theme,
                isNight: theme === "night",
                toggleTheme,
                setTheme,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme(): ThemeContextValue {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
}
