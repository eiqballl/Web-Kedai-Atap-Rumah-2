"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ThemeCrossfadeImage } from "@/components/ui/ThemeCrossfadeImage";
import { GALLERY_ITEMS } from "@/data/gallery";

const MARQUEE_PHRASES: readonly string[] = [
    "Atap Rumah 2",
    "Samarinda",
    "Siang sejuk, malam hangat",
    "Seduhan harian",
] as const;

export function Gallery() {
    const galleryRef = useRef<HTMLElement>(null);
    const shouldReduceMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: galleryRef,
        offset: ["start end", "end start"],
    });

    const trackX = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);

    return (
        <section
            id="galeri"
            ref={galleryRef}
            className="section-block relative z-0 overflow-hidden bg-[var(--sec-gallery-bg)] py-24 text-[var(--sec-gallery-text)] scroll-mt-16 md:py-32"
        >
            {/* Right-aligned header with >= 48px clearance (md:pl-12) from left cup */}
            <div className="relative z-20 mx-auto max-w-7xl px-4 md:px-10">
                <div className="md:ml-auto md:w-[56%] md:pl-12">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-eyebrow)] md:text-[12px]">
                        Galeri · Foto Contoh
                    </p>
                    <h2 className="mt-4 font-display text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[1.05] font-semibold tracking-[-0.025em]">
                        Sudut ruang.
                    </h2>
                    <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.6] text-[var(--text-secondary)] md:text-[16px]">
                        Geser ke samping untuk melihat suasana tempat dari siang hingga
                        lampu malam menyala.
                    </p>
                </div>
            </div>

            {/* Horizontal Gallery Strip (free scroll-snap on mobile, smooth scroll drift on desktop) */}
            <div
                tabIndex={0}
                aria-label="Galeri foto suasana kedai, geser ke samping"
                className="relative z-20 mt-12 overflow-x-auto px-4 pb-4 snap-x snap-mandatory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--sec-gallery-accent)] md:overflow-hidden md:px-10"
            >
                <motion.div
                    style={shouldReduceMotion ? undefined : { x: trackX }}
                    className="flex gap-6 will-change-transform md:pl-[34%]"
                >
                    {GALLERY_ITEMS.map((item) => (
                        <figure
                            key={item.id}
                            className="w-[76vw] shrink-0 snap-start sm:w-[44vw] lg:w-[300px]"
                        >
                            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[var(--border-hairline)]">
                                <ThemeCrossfadeImage
                                    daySrc={item.daySrc}
                                    nightSrc={item.nightSrc}
                                    alt={item.alt}
                                    sizes="(max-width: 640px) 76vw, (max-width: 1024px) 44vw, 300px"
                                    className="h-full w-full"
                                />
                            </div>
                            <figcaption className="mt-4">
                                <p className="font-display text-[1.125rem] font-semibold">
                                    {item.title}
                                </p>
                            </figcaption>
                        </figure>
                    ))}
                </motion.div>
            </div>

            {/* Thin Editorial Marquee */}
            <div className="relative z-20 group mt-16 flex w-full overflow-hidden border-y border-[var(--border-hairline)] py-4 select-none">
                <div className="flex shrink-0 items-center gap-8 pr-8 will-change-transform animate-[marquee_28s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
                    {MARQUEE_PHRASES.map((phrase, index) => (
                        <span
                            key={`m1-${index}`}
                            className="inline-flex items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]"
                        >
                            <span>{phrase}</span>
                            <span
                                aria-hidden="true"
                                className="h-1 w-1 rounded-full bg-[var(--sec-gallery-accent)]"
                            />
                        </span>
                    ))}
                </div>
                <div
                    aria-hidden="true"
                    className="flex shrink-0 items-center gap-8 pr-8 will-change-transform animate-[marquee_28s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none"
                >
                    {MARQUEE_PHRASES.map((phrase, index) => (
                        <span
                            key={`m2-${index}`}
                            className="inline-flex items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]"
                        >
                            <span>{phrase}</span>
                            <span
                                aria-hidden="true"
                                className="h-1 w-1 rounded-full bg-[var(--sec-gallery-accent)]"
                            />
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
