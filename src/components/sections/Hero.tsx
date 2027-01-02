"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, MapPin } from "lucide-react";
import { ThemeCrossfadeImage } from "@/components/ui/ThemeCrossfadeImage";
import { CAFE_INFO } from "@/data/info";
import { HERO_LINE_TRANSITION } from "@/lib/motion";
import { getOpeningStatusWita, type OpeningStatus } from "@/lib/time";

export function Hero() {
    const shouldReduceMotion = useReducedMotion();
    const [openingStatus, setOpeningStatus] = useState<OpeningStatus | null>(null);

    useEffect(() => {
        const updateStatus = () => {
            setOpeningStatus(getOpeningStatusWita(CAFE_INFO.schedule));
        };
        updateStatus();
        const timer = window.setInterval(updateStatus, 60_000);
        return () => window.clearInterval(timer);
    }, []);

    return (
        <section
            id="top"
            className="section-block relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[var(--sec-hero-bg)] px-4 pt-24 pb-24 text-[var(--sec-hero-text)] md:px-10 md:pt-28 md:pb-12"
        >
            {/* Full-Visibility Cafe Photo Background + Targeted Contrast Gradients Behind Text (z-0) */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
            >
                <ThemeCrossfadeImage
                    daySrc={CAFE_INFO.heroPhoto.daySrc}
                    nightSrc={CAFE_INFO.heroPhoto.nightSrc}
                    alt={CAFE_INFO.heroPhoto.alt}
                    sizes="100vw"
                    priority
                    className="h-full w-full"
                />
                {/* Soft top scrim for navbar legibility */}
                <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#1C1613]/45 to-transparent" />
                {/* Soft radial scrim behind center display title */}
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "radial-gradient(ellipse 75% 42% at 50% 48%, rgba(28, 22, 19, 0.52) 0%, rgba(28, 22, 19, 0) 72%)",
                    }}
                />
                {/* Bottom scrim behind status, subtitle, and CTAs for WCAG AA contrast */}
                <div className="absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-[#1C1613]/88 via-[#1C1613]/52 to-transparent" />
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

            {/* Bottom Content: Status Buka, Subtitle, and Primary + Secondary CTAs (z-20, above cup) */}
            <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    ...HERO_LINE_TRANSITION,
                    delay: shouldReduceMotion ? 0 : 0.18,
                }}
                className="relative z-20 mx-auto flex w-full max-w-7xl flex-col items-start gap-6 md:flex-row md:items-end md:justify-between"
            >
                <div className="flex flex-col items-start gap-3">
                    <div className="min-h-[32px]">
                        {openingStatus ? (
                            <span
                                aria-live="polite"
                                className="inline-flex items-center gap-2 rounded-full border border-[var(--sec-hero-text)]/25 bg-[#1C1613]/60 px-3.5 py-1 text-[12px] font-medium tracking-[0.04em] text-[var(--sec-hero-text)] backdrop-blur-sm md:text-[13px]"
                            >
                                <span
                                    aria-hidden="true"
                                    className={`h-2 w-2 shrink-0 rounded-full ${
                                        openingStatus.isOpen
                                            ? "bg-[var(--status-open)]"
                                            : "bg-[var(--status-closed)]"
                                    }`}
                                />
                                <span>{openingStatus.label} WITA</span>
                            </span>
                        ) : null}
                    </div>

                    <p className="max-w-[46ch] text-base leading-[1.65] text-[var(--sec-hero-text)]/90 md:text-[18px]">
                        Satu kedai di Samarinda dengan dua suasana: terang di siang hari,
                        hangat saat malam tiba.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <motion.a
                        href="#menu"
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                        className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-[var(--sec-hero-accent)] px-6 py-3 text-[14px] font-semibold text-[var(--sec-hero-on-accent)] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                    >
                        <span>Lihat menu</span>
                        <ArrowDown
                            className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5 motion-reduce:transform-none"
                            aria-hidden="true"
                        />
                    </motion.a>

                    <motion.a
                        href={CAFE_INFO.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                        className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-[var(--sec-hero-text)]/40 bg-[#1C1613]/55 px-5 py-3 text-[14px] font-semibold text-[var(--sec-hero-text)] backdrop-blur-sm transition-colors duration-150 hover:bg-[#1C1613]/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                    >
                        <MapPin className="h-4 w-4" aria-hidden="true" />
                        <span>Petunjuk arah</span>
                    </motion.a>
                </div>
            </motion.div>
        </section>
    );
}
