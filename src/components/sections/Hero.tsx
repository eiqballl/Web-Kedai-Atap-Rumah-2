"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { ThemeCrossfadeImage } from "@/components/ui/ThemeCrossfadeImage";
import { CAFE_INFO } from "@/data/info";
import { HERO_LINE_TRANSITION } from "@/lib/motion";

export function Hero() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section
            id="top"
            className="section-block relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[var(--sec-hero-bg)] px-4 pt-24 pb-24 text-[var(--sec-hero-text)] md:px-10 md:pt-28 md:pb-12"
        >
            {/* Subtle Transparent Cafe Photo Background + Color Overlay (z-0) */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
            >
                <div className="h-full w-full opacity-25 mix-blend-multiply">
                    <ThemeCrossfadeImage
                        daySrc={CAFE_INFO.heroPhoto.daySrc}
                        nightSrc={CAFE_INFO.heroPhoto.nightSrc}
                        alt={CAFE_INFO.heroPhoto.alt}
                        sizes="100vw"
                        priority
                        className="h-full w-full"
                    />
                </div>
                <div className="absolute inset-0 bg-[var(--sec-hero-bg)]/80" />
            </div>

            {/* Floating Micro-Elements (z-[12], pointer-events-none) */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[12] flex items-center justify-center overflow-hidden"
            >
                {/* Top-left floating starburst & micro-label */}
                <motion.div
                    animate={
                        shouldReduceMotion
                            ? undefined
                            : { y: [-6, 6, -6], rotate: [-6, 6, -6] }
                    }
                    transition={
                        shouldReduceMotion
                            ? undefined
                            : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
                    }
                    className="absolute top-[22%] left-[8%] hidden items-center gap-2 rounded-full border border-[var(--border-hairline)] px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.1em] opacity-80 will-change-transform sm:inline-flex md:left-[12%]"
                >
                    <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                    >
                        <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                    </svg>
                    <span>EST. SAMARINDA</span>
                </motion.div>

                {/* Right floating micro-label & starburst */}
                <motion.div
                    animate={
                        shouldReduceMotion
                            ? undefined
                            : { y: [6, -6, 6], rotate: [5, -5, 5] }
                    }
                    transition={
                        shouldReduceMotion
                            ? undefined
                            : { duration: 6.2, repeat: Infinity, ease: "easeInOut" }
                    }
                    className="absolute right-[8%] bottom-[26%] hidden items-center gap-2 rounded-full border border-[var(--border-hairline)] px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.1em] opacity-80 will-change-transform sm:inline-flex md:right-[12%]"
                >
                    <span>FRESH BREW</span>
                    <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                    >
                        <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                    </svg>
                </motion.div>
            </div>

            {/* Top spacer */}
            <div aria-hidden="true" className="relative z-[5] h-4" />

            {/* Depth-Sandwiched Display Text: "ATAP" behind cup (z-[5]), "RUMAH 2" in front of cup (z-20) */}
            <h1 className="pointer-events-none flex flex-1 flex-col items-center justify-center select-none text-center font-display text-[clamp(4.5rem,15vw,13rem)] leading-[0.9] font-bold tracking-[-0.04em] uppercase">
                <motion.span
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={HERO_LINE_TRANSITION}
                    className="relative z-[5] block"
                >
                    ATAP
                </motion.span>
                <motion.span
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        ...HERO_LINE_TRANSITION,
                        delay: shouldReduceMotion ? 0 : 0.08,
                    }}
                    style={{
                        textShadow: "0 14px 36px rgba(28, 22, 19, 0.35)",
                    }}
                    className="relative z-20 block"
                >
                    RUMAH&nbsp;2
                </motion.span>
            </h1>

            {/* Bottom-Left Short Subtitle + Single Primary CTA (z-20, above cup) */}
            <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    ...HERO_LINE_TRANSITION,
                    delay: shouldReduceMotion ? 0 : 0.18,
                }}
                className="relative z-20 mx-auto flex w-full max-w-7xl flex-col items-start gap-6 md:flex-row md:items-end md:justify-between"
            >
                <p className="max-w-[46ch] text-base leading-[1.65] text-[var(--text-secondary)] md:text-[18px]">
                    Satu kedai di Samarinda dengan dua suasana: terang di siang hari,
                    hangat saat malam tiba.
                </p>

                <motion.a
                    href="#menu"
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                    className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-[var(--sec-hero-accent)] px-6 py-3 text-[14px] font-semibold text-[var(--sec-hero-on-accent)] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                >
                    <span>Lihat Menu</span>
                    <ArrowDown
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5 motion-reduce:transform-none"
                        aria-hidden="true"
                    />
                </motion.a>
            </motion.div>
        </section>
    );
}
