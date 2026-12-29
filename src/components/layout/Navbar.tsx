"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { EDITORIAL_TRANSITION } from "@/lib/motion";

interface NavLinkItem {
    label: string;
    href: string;
}

const NAV_LINKS: readonly NavLinkItem[] = [
    { label: "Suasana", href: "#suasana" },
    { label: "Menu", href: "#menu" },
    { label: "Galeri", href: "#galeri" },
    { label: "Lokasi", href: "#lokasi" },
] as const;

export function Navbar() {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        const nextScrolled = latest > 24;
        if (nextScrolled !== isScrolled) {
            setIsScrolled(nextScrolled);
        }
    });

    return (
        <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 md:px-8">
            <nav
                aria-label="Navigasi utama"
                className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ${
                    isScrolled
                        ? "border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 shadow-sm backdrop-blur-md"
                        : "border border-transparent bg-[var(--bg-surface)]/45 backdrop-blur-sm"
                }`}
            >
                <a
                    href="#top"
                    className="font-display text-lg font-semibold tracking-tight text-[var(--text-primary)] md:text-xl"
                >
                    Kedai Atap <span className="italic font-normal">Rumah 2</span>
                </a>

                <ul className="hidden items-center gap-8 md:flex">
                    {NAV_LINKS.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-2.5">
                    <ThemeToggle />

                    <button
                        type="button"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
                        aria-expanded={mobileOpen}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)] md:hidden"
                    >
                        {mobileOpen ? (
                            <X className="h-4 w-4" aria-hidden="true" />
                        ) : (
                            <Menu className="h-4 w-4" aria-hidden="true" />
                        )}
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {mobileOpen ? (
                    <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.98 }}
                        transition={EDITORIAL_TRANSITION}
                        className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 p-4 shadow-lg backdrop-blur-md md:hidden"
                    >
                        <ul className="flex flex-col gap-1">
                            {NAV_LINKS.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="block rounded-xl px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)]"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                ) : null}
            </AnimatePresence>
        </header>
    );
}
