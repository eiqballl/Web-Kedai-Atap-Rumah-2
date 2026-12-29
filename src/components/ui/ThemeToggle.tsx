"use client";

import type { MouseEvent } from "react";
import { flushSync } from "react-dom";
import { useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

interface ThemeToggleProps {
    className?: string;
}

interface ViewTransitionLike {
    ready: Promise<void>;
}

type DocumentWithViewTransition = Document & {
    startViewTransition?: (updateCallback: () => void) => ViewTransitionLike;
};

export function ThemeToggle({ className = "" }: ThemeToggleProps) {
    const { isNight, toggleTheme } = useTheme();
    const shouldReduceMotion = useReducedMotion();

    const handleToggle = (event: MouseEvent<HTMLButtonElement>) => {
        const doc = document as DocumentWithViewTransition;

        if (shouldReduceMotion || typeof doc.startViewTransition !== "function") {
            toggleTheme();
            return;
        }

        const rect = event.currentTarget.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        const endRadius = Math.hypot(
            Math.max(x, window.innerWidth - x),
            Math.max(y, window.innerHeight - y)
        );

        const transition = doc.startViewTransition(() => {
            flushSync(() => {
                toggleTheme();
            });
        });

        transition.ready
            .then(() => {
                document.documentElement.animate(
                    {
                        clipPath: [
                            `circle(0px at ${x}px ${y}px)`,
                            `circle(${endRadius}px at ${x}px ${y}px)`,
                        ],
                    },
                    {
                        duration: 600,
                        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                        pseudoElement: "::view-transition-new(root)",
                    }
                );
            })
            .catch(() => {
                // Fallback safely if view transition animation is interrupted.
            });
    };

    return (
        <button
            type="button"
            onClick={handleToggle}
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
