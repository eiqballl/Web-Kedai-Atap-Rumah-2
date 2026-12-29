"use client";

import { useMemo, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Clock, MapPin } from "lucide-react";
import { CupDock } from "@/components/ui/CupDock";
import { ThemeCrossfadeImage } from "@/components/ui/ThemeCrossfadeImage";
import { CAFE_INFO } from "@/data/info";
import { HERO_LINE_TRANSITION, HERO_ZOOM_TRANSITION } from "@/lib/motion";
import { getOpeningStatusWita } from "@/lib/time";

export function Hero() {
    const heroRef = useRef<HTMLElement>(null);
    const shouldReduceMotion = useReducedMotion();
    const status = useMemo(() => getOpeningStatusWita(CAFE_INFO.schedule), []);

    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"],
    });

    const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

    return (
        <section
            id="top"
            ref={heroRef}
            className="mx-auto max-w-6xl px-5 pt-6 pb-16 md:px-10 md:pt-8 md:pb-24"
        >
            {/* Hero photo with gentle gable roof cut at bottom edge */}
            <div
                className="relative h-[42svh] min-h-[260px] w-full overflow-hidden rounded-[4px] md:h-[52svh]"
                style={{
                    clipPath:
                        "polygon(0 0, 100% 0, 100% 93%, 68% 93%, 50% 82%, 32% 93%, 0 93%)",
                }}
            >
                <motion.div
                    initial={shouldReduceMotion ? false : { scale: 1.06 }}
                    animate={{ scale: 1 }}
                    transition={HERO_ZOOM_TRANSITION}
                    style={shouldReduceMotion ? undefined : { y: parallaxY }}
                    className="h-full w-full will-change-transform"
                >
                    <ThemeCrossfadeImage
                        daySrc={CAFE_INFO.heroPhoto.daySrc}
                        nightSrc={CAFE_INFO.heroPhoto.nightSrc}
                        alt={CAFE_INFO.heroPhoto.alt}
                        sizes="(max-width: 768px) 100vw, 1152px"
                        priority
                        className="h-full w-full"
                    />
                </motion.div>
            </div>

            {/* Text placed cleanly below photo for guaranteed contrast */}
            <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-2xl">
                    <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ ...HERO_LINE_TRANSITION, delay: shouldReduceMotion ? 0 : 0.25 }}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-secondary)]"
                    >
                        <Clock
                            className="h-4 w-4 shrink-0 text-[var(--accent)]"
                            aria-hidden="true"
                        />
                        <span suppressHydrationWarning>
                            {status.label} (WITA)
                        </span>
                    </motion.div>

                    <div className="overflow-hidden">
                        <motion.h1
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ ...HERO_LINE_TRANSITION, delay: shouldReduceMotion ? 0 : 0.42 }}
                            className="mt-3 font-display text-[40px] leading-[1.05] tracking-tight text-[var(--text-primary)] md:text-[72px]"
                        >
                            Kedai Atap Rumah&nbsp;2
                        </motion.h1>
                    </div>

                    <div className="overflow-hidden">
                        <motion.p
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ ...HERO_LINE_TRANSITION, delay: shouldReduceMotion ? 0 : 0.58 }}
                            className="mt-4 max-w-[65ch] text-base leading-[1.6] text-[var(--text-secondary)] md:text-[17px]"
                        >
                            Satu kedai di {CAFE_INFO.city} dengan dua suasana: terang dan
                            sejuk saat siang, hangat di bawah lampu teras saat malam.
                        </motion.p>
                    </div>

                    <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ ...HERO_LINE_TRANSITION, delay: shouldReduceMotion ? 0 : 0.74 }}
                        className="mt-7 flex flex-wrap items-center gap-3"
                    >
                        <a
                            href="#menu"
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-[var(--on-accent)] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                        >
                            <span>Lihat menu</span>
                            <ArrowDown className="h-4 w-4" aria-hidden="true" />
                        </a>

                        <a
                            href={CAFE_INFO.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-control)] bg-[var(--bg-surface)] px-6 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                        >
                            <MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                            <span>Petunjuk arah</span>
                        </a>
                    </motion.div>
                </div>

                <CupDock className="w-44 self-center md:w-72" />
            </div>
        </section>
    );
}
