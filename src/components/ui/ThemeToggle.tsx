"use client";

import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { EDITORIAL_TRANSITION } from "@/lib/motion";

interface ThemeToggleProps {
    className?: string;
}

export function ThemeToggle({ className = "" }: ThemeToggleProps) {
    const { theme, isNight, toggleTheme } = useTheme();

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={isNight ? "Aktifkan mode siang" : "Aktifkan mode malam"}
            aria-pressed={isNight}
            className={`relative inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] shadow-sm transition-colors duration-300 hover:bg-[var(--bg-elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] ${className}`}
        >
            <span className="relative flex h-4 w-4 items-center justify-center">
                <motion.span
                    initial={false}
                    animate={{
                        opacity: isNight ? 0 : 1,
                        scale: isNight ? 0.6 : 1,
                        rotate: isNight ? -45 : 0,
                    }}
                    transition={EDITORIAL_TRANSITION}
                    className="absolute inset-0 flex items-center justify-center text-[var(--accent-secondary)]"
                >
                    <Sun className="h-4 w-4" aria-hidden="true" />
                </motion.span>
                <motion.span
                    initial={false}
                    animate={{
                        opacity: isNight ? 1 : 0,
                        scale: isNight ? 1 : 0.6,
                        rotate: isNight ? 0 : 45,
                    }}
                    transition={EDITORIAL_TRANSITION}
                    className="absolute inset-0 flex items-center justify-center text-[var(--accent-secondary)]"
                >
                    <Moon className="h-4 w-4" aria-hidden="true" />
                </motion.span>
            </span>
            <span className="select-none tracking-wide">
                {theme === "day" ? "Siang" : "Malam"}
            </span>
        </button>
    );
}
