"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, MapPin } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { ThemeCrossfadeImage } from "@/components/ui/ThemeCrossfadeImage";
import { EDITORIAL_TRANSITION } from "@/lib/motion";

export function Hero() {
    const heroRef = useRef<HTMLElement>(null);
    const shouldReduceMotion = useReducedMotion();
    const { isNight } = useTheme();

    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"],
    });

    const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
    const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
    const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

    return (
        <section
            id="top"
            ref={heroRef}
            className="relative flex min-h-[100svh] w-full items-end overflow-hidden pt-28 pb-16 md:items-center md:py-32"
        >
            {/* Full-bleed ThemeCrossfadeImage with Scroll Parallax */}
            <motion.div
                style={
                    shouldReduceMotion
                        ? undefined
                        : {
                              y: imageY,
                              scale: imageScale,
                          }
                }
                className="pointer-events-none absolute inset-0 z-0 will-change-transform"
            >
                <ThemeCrossfadeImage
                    daySrc="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1800&q=85"
                    nightSrc="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=85"
                    alt="Suasana ruang terbuka dan interior Kedai Atap Rumah 2 di Samarinda"
                    sizes="100vw"
                    priority
                    className="h-full w-full"
                />

                {/* Editorial gradient scrim for crisp contrast in both Day & Night */}
                <div
                    className="absolute inset-0 transition-opacity duration-700"
                    style={{
                        background: isNight
                            ? "linear-gradient(105deg, rgba(20,17,15,0.88) 0%, rgba(20,17,15,0.62) 50%, rgba(20,17,15,0.35) 100%)"
                            : "linear-gradient(105deg, rgba(250,247,242,0.92) 0%, rgba(250,247,242,0.72) 52%, rgba(250,247,242,0.28) 100%)",
                    }}
                />
            </motion.div>

            {/* Hero Content */}
            <motion.div
                style={shouldReduceMotion ? undefined : { opacity: contentOpacity }}
                className="relative z-20 mx-auto w-full max-w-7xl px-5 md:px-10"
            >
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={EDITORIAL_TRANSITION}
                    className="max-w-2xl"
                >
                    <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-4 py-1.5 text-xs font-medium text-[var(--text-primary)] backdrop-blur-md">
                        <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                        <span>Samarinda, Kalimantan Timur</span>
                    </div>

                    <h1 className="mt-6 font-display text-4xl leading-[1.08] font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl md:text-7xl">
                        Ruang Seduh di{" "}
                        <span className="italic font-medium text-[var(--accent-primary)]">
                            Atap Kota.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-lg text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">
                        {isNight
                            ? "Saat senja turun di Samarinda, lampu temaram dan aroma espresso hangat mengambil alih suasana."
                            : "Cahaya pagi yang lapang, seduhan manual yang presisi, dan sudut tenang untuk bekerja atau berbincang."}
                    </p>

                    <div className="mt-9 flex flex-wrap items-center gap-4">
                        <a
                            href="#menu"
                            className="inline-flex items-center gap-2.5 rounded-full bg-[var(--accent-primary)] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
                        >
                            <span>Explore Menu</span>
                            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                        </a>

                        <a
                            href="#suasana"
                            className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-6 py-3.5 text-sm font-medium text-[var(--text-primary)] backdrop-blur-md transition-colors hover:bg-[var(--bg-elevated)]"
                        >
                            Lihat Suasana
                        </a>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
}
