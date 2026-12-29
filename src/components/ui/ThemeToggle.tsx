"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

interface ThemeToggleProps {
    className?: string;
}

export function ThemeToggle({ className = "" }: ThemeToggleProps) {
    const { isNight, toggleTheme } = useTheme();

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={isNight ? "Ganti ke tampilan siang" : "Ganti ke tampilan malam"}
            aria-pressed={isNight}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-control)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${className}`}
        >
            <span className="only-day inline-flex items-center gap-2">
                <Sun className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span className="select-none">Siang</span>
            </span>
            <span className="only-night inline-flex items-center gap-2">
                <Moon className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span className="select-none">Malam</span>
            </span>
        </button>
    );
}
