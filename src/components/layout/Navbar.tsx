"use client";

import { useRef, useState } from "react";
import {
    AnimatePresence,
    motion,
    useMotionValueEvent,
    useReducedMotion,
    useScroll,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { EDITORIAL_EASE } from "@/lib/motion";

interface NavLinkItem {
    label: string;
    href: string;
}

const NAV_LINKS: readonly NavLinkItem[] = [
    { label: "Suasana", href: "#suasana" },
    { label: "Menu", href: "#menu" },
    { label: "Galeri", href: "#galeri" },
    { label: "Lokasi", href: "#kunjungi" },
] as const;

export function Navbar() {
    const { scrollY } = useScroll();
    const shouldReduceMotion = useReducedMotion();
    const [isNearTop, setIsNearTop] = useState(true);
    const [manualOpen, setManualOpen] = useState(false);
    const openedAtYRef = useRef(0);

    useMotionValueEvent(scrollY, "change", (latest) => {
        // Hysteresis prevents rapid flicker around a single scroll threshold
        if (isNearTop && latest > 110) {
            setIsNearTop(false);
        } else if (!isNearTop && latest < 50) {
            setIsNearTop(true);
            setManualOpen(false);
        }

        if (manualOpen && Math.abs(latest - openedAtYRef.current) > 80) {
            setManualOpen(false);
        }
    });

    const isVisible = isNearTop || manualOpen;

    const handleOpenNavbar = () => {
        openedAtYRef.current = scrollY.get();
        setManualOpen(true);
    };

    const handleCloseNavbar = () => {
        setManualOpen(false);
    };

    return (
        <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
            <AnimatePresence initial={false} mode="wait">
                {isVisible ? (
                    <motion.div
                        key="full-navbar"
                        initial={
                            shouldReduceMotion
                                ? { opacity: 0 }
                                : { opacity: 0, y: -16 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                            shouldReduceMotion
                                ? { opacity: 0 }
                                : { opacity: 0, y: -16 }
                        }
                        transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                        className="px-4 pt-4 will-change-transform md:px-10 md:pt-5"
                    >
                        <nav
                            aria-label="Navigasi utama"
                            className="liquid-glass pointer-events-auto mx-auto flex max-w-5xl items-center justify-between rounded-full px-5 py-1.5 text-[var(--sec-hero-text)]"
                        >
                            <a
                                href="#top"
                                onClick={handleCloseNavbar}
                                className="inline-flex min-h-[44px] items-center font-display text-lg font-semibold tracking-tight transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                            >
                                Kedai Atap
                            </a>

                            <div className="flex items-center gap-4 md:gap-6">
                                <ul className="hidden items-center gap-6 md:flex">
                                    {NAV_LINKS.map((link) => (
                                        <li key={link.href}>
                                            <a
                                                href={link.href}
                                                onClick={handleCloseNavbar}
                                                className="inline-flex min-h-[44px] items-center text-[13px] font-medium uppercase tracking-[0.1em] text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current md:text-[14px]"
                                            >
                                                {link.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>

                                <ThemeToggle className="border-white/20 bg-white/10" />

                                {!isNearTop ? (
                                    <motion.button
                                        type="button"
                                        whileTap={
                                            shouldReduceMotion
                                                ? undefined
                                                : { scale: 0.95 }
                                        }
                                        onClick={handleCloseNavbar}
                                        aria-label="Sembunyikan navigasi"
                                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                                    >
                                        <X className="h-4 w-4" aria-hidden="true" />
                                    </motion.button>
                                ) : null}
                            </div>
                        </nav>
                    </motion.div>
                ) : (
                    <motion.div
                        key="navbar-trigger"
                        initial={
                            shouldReduceMotion
                                ? { opacity: 0 }
                                : { opacity: 0, scale: 0.94 }
                        }
                        animate={{ opacity: 1, scale: 1 }}
                        exit={
                            shouldReduceMotion
                                ? { opacity: 0 }
                                : { opacity: 0, scale: 0.94 }
                        }
                        transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                        className="fixed top-5 right-6 will-change-transform"
                    >
                        <motion.button
                            type="button"
                            whileTap={
                                shouldReduceMotion ? undefined : { scale: 0.96 }
                            }
                            onClick={handleOpenNavbar}
                            aria-label="Tampilkan navigasi"
                            className="pointer-events-auto inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-full border border-[var(--sec-hero-text)]/15 bg-[var(--sec-hero-accent)]/25 px-4 py-2 text-[13px] font-medium uppercase tracking-[0.1em] text-[var(--sec-hero-text)] backdrop-blur-md transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current md:text-[14px]"
                        >
                            <Menu className="h-4 w-4" aria-hidden="true" />
                            <span className="hidden sm:inline">Menu</span>
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
