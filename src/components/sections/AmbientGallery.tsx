"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { GALLERY_ITEMS } from "@/data/gallery";
import { Marquee } from "@/components/ui/Marquee";
import { ThemeCrossfadeImage } from "@/components/ui/ThemeCrossfadeImage";
import { EDITORIAL_TRANSITION } from "@/lib/motion";

const MARQUEE_PHRASES: readonly string[] = [
    "KEDAI ATAP RUMAH 2",
    "SAMARINDA",
    "SIANG TENANG • MALAM HANGAT",
    "SLOW BAR & ROOFTOP",
    "GULA AREN KALIMANTAN",
] as const;

export function AmbientGallery() {
    const galleryRef = useRef<HTMLElement>(null);
    const shouldReduceMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: galleryRef,
        offset: ["start end", "end start"],
    });

    const trackX = useTransform(scrollYProgress, [0, 1], ["2%", "-22%"]);

    return (
        <section
            id="galeri"
            ref={galleryRef}
            className="relative z-20 overflow-hidden py-24 md:py-32"
        >
            {/* Editorial Marquee Band */}
            <div className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-5">
                <Marquee durationSeconds={28}>
                    {MARQUEE_PHRASES.map((phrase, index) => (
                        <span
                            key={`${phrase}-${index}`}
                            className="inline-flex items-center gap-8 font-display text-xl font-medium tracking-wide text-[var(--text-primary)] md:text-2xl"
                        >
                            <span>{phrase}</span>
                            <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 rounded-full bg-[var(--accent-secondary)]"
                            />
                        </span>
                    ))}
                </Marquee>
            </div>

            <div className="mx-auto mt-16 max-w-7xl px-5 md:px-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={EDITORIAL_TRANSITION}
                    className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
                >
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-secondary)]">
                            Galeri Suasana
                        </p>
                        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] md:text-5xl">
                            Dari teras pagi ke{" "}
                            <span className="italic font-normal">lampu senja.</span>
                        </h2>
                    </div>
                    <p className="max-w-sm text-sm text-[var(--text-secondary)]">
                        Ubah mode Siang atau Malam di bagian atas untuk melihat peralihan cahaya ruang kami.
                    </p>
                </motion.div>
            </div>

            {/* Scroll-Driven Horizontal Gallery Strip */}
            <div className="mt-12 overflow-hidden px-5 md:px-10">
                <motion.div
                    style={shouldReduceMotion ? undefined : { x: trackX }}
                    className="flex gap-5 will-change-transform"
                >
                    {GALLERY_ITEMS.map((item) => (
                        <article
                            key={item.id}
                            className="group relative w-[78vw] shrink-0 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] sm:w-[46vw] lg:w-[30vw]"
                        >
                            <div className="relative aspect-[4/5] w-full overflow-hidden">
                                <ThemeCrossfadeImage
                                    daySrc={item.daySrc}
                                    nightSrc={item.nightSrc}
                                    alt={item.title}
                                    sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 30vw"
                                    className="h-full w-full"
                                />
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                                <div className="absolute inset-x-0 bottom-0 p-5">
                                    <h3 className="font-display text-xl font-semibold text-white">
                                        {item.title}
                                    </h3>
                                    <p className="mt-1 text-xs leading-relaxed text-white/80">
                                        {item.caption}
                                    </p>
                                </div>
                            </div>
                        </article>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
