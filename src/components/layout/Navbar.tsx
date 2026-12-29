"use client";

import { ThemeToggle } from "@/components/ui/ThemeToggle";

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
    return (
        <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 md:px-10 md:pt-6">
            <nav
                aria-label="Navigasi utama"
                className="mx-auto flex max-w-7xl items-center justify-between text-[var(--sec-hero-text)]"
            >
                <a
                    href="#top"
                    className="inline-flex min-h-[44px] items-center font-display text-lg font-semibold tracking-tight transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                >
                    Kedai Atap
                </a>

                <div className="flex items-center gap-6">
                    <ul className="hidden items-center gap-6 rounded-full border border-[var(--border-hairline)] bg-[var(--sec-hero-bg)]/55 px-6 py-1.5 backdrop-blur-md md:flex">
                        {NAV_LINKS.map((link) => (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    className="inline-flex min-h-[44px] items-center text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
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
