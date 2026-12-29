"use client";

import { ThemeToggle } from "@/components/ui/ThemeToggle";

interface NavLinkItem {
    label: string;
    href: string;
}

const NAV_LINKS: readonly NavLinkItem[] = [
    { label: "Menu", href: "#menu" },
    { label: "Suasana", href: "#suasana" },
    { label: "Kunjungi", href: "#kunjungi" },
] as const;

export function Navbar() {
    return (
        <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-base)] transition-colors duration-600">
            <nav
                aria-label="Navigasi utama"
                className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:px-10"
            >
                <a
                    href="#top"
                    className="inline-flex min-h-[44px] items-center gap-2.5 text-[var(--text-primary)] transition-colors duration-150 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                    <svg
                        width="28"
                        height="16"
                        viewBox="0 0 28 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                        className="shrink-0 text-[var(--accent)]"
                    >
                        <path
                            d="M1 12L9 12L14 3L19 12L27 12"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    <span className="font-display text-lg tracking-tight md:text-xl">
                        Kedai Atap Rumah 2
                    </span>
                </a>

                <div className="flex items-center gap-6">
                    <ul className="hidden items-center gap-6 md:flex">
                        {NAV_LINKS.map((link) => (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    className="inline-flex min-h-[44px] items-center px-1 text-sm font-semibold text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <ThemeToggle />
                </div>
            </nav>
        </header>
    );
}
