"use client";

import { useRef, useState } from "react";
import {
    motion,
    useMotionValueEvent,
    useReducedMotion,
    useScroll,
} from "framer-motion";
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

const SCROLL_DELTA_THRESHOLD = 6;
const TOP_REVEAL_THRESHOLD = 80;

export function Navbar() {
    const { scrollY } = useScroll();
    const shouldReduceMotion = useReducedMotion();
    const [isHidden, setIsHidden] = useState(false);
    const lastScrollYRef = useRef(0);

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = lastScrollYRef.current;

        if (latest <= TOP_REVEAL_THRESHOLD) {
            setIsHidden(false);
            lastScrollYRef.current = latest;
            return;
        }

        // Small threshold avoids flicker on trackpad / momentum scroll.
        if (Math.abs(latest - previous) < SCROLL_DELTA_THRESHOLD) {
            return;
        }

        setIsHidden(latest > previous);
        lastScrollYRef.current = latest;
    });

    const hideMotion = shouldReduceMotion
        ? { opacity: 0 }
        : { opacity: 0, y: "-130%" };

    return (
        <header
            onFocusCapture={() => setIsHidden(false)}
            className="pointer-events-none fixed inset-x-0 top-0 z-40"
        >
            <motion.div
                initial={false}
                animate={isHidden ? hideMotion : { opacity: 1, y: 0 }}
                transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                className={`px-4 pt-4 will-change-transform md:px-10 md:pt-5 ${
                    isHidden ? "pointer-events-none" : "pointer-events-auto"
                }`}
            >
                <nav
                    aria-label="Navigasi utama"
                    className="liquid-glass mx-auto flex max-w-5xl items-center justify-between rounded-full px-5 py-1.5 text-[var(--sec-hero-text)]"
                >
                    <a
                        href="#top"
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
                                        className="inline-flex min-h-[44px] items-center text-[13px] font-medium uppercase tracking-[0.1em] text-[var(--sec-hero-text)] underline-offset-4 transition-opacity duration-150 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current md:text-[14px]"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <ThemeToggle className="border-white/20 bg-white/10" />
                    </div>
                </nav>
            </motion.div>
        </header>
    );
}
