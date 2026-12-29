"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ThemeCrossfadeImage } from "@/components/ui/ThemeCrossfadeImage";
import { GALLERY_ITEMS } from "@/data/gallery";
import type { GalleryItem } from "@/types";

function cleanTitle(title: string): string {
    return title.replace(/\s*\(Contoh\)/gi, "").trim();
}

interface StripPhotoCardProps {
    item: GalleryItem;
    isWide: boolean;
}

function StripPhotoCard({ item, isWide }: StripPhotoCardProps) {
    return (
        <figure
            tabIndex={0}
            className={`group relative h-[180px] shrink-0 snap-start overflow-hidden rounded-xl border border-[var(--border-hairline)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sec-gallery-accent)] md:h-[220px] lg:h-[240px] ${
                isWide
                    ? "w-[360px] md:w-[440px]"
                    : "w-[220px] md:w-[260px]"
            }`}
        >
            <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-focus-visible:scale-[1.04] motion-reduce:transform-none">
                <ThemeCrossfadeImage
                    daySrc={item.daySrc}
                    nightSrc={item.nightSrc}
                    alt={item.alt}
                    sizes={
                        isWide
                            ? "(max-width: 768px) 360px, 440px"
                            : "(max-width: 768px) 220px, 260px"
                    }
                    className="h-full w-full"
                />
            </div>

            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col justify-end bg-gradient-to-t from-black/75 via-black/30 to-transparent p-4 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <p className="font-display text-lg font-semibold text-white">
                    {cleanTitle(item.title)}
                </p>
                <p className="mt-1 line-clamp-1 text-[13px] text-white/85 md:text-[14px]">
                    {item.caption}
                </p>
            </figcaption>
        </figure>
    );
}

export function Gallery() {
    const galleryRef = useRef<HTMLElement>(null);
    const shouldReduceMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: galleryRef,
        offset: ["start end", "end start"],
    });

    const topRowX = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
    const bottomRowX = useTransform(scrollYProgress, [0, 1], ["-14%", "0%"]);

    const topRowItems = GALLERY_ITEMS.slice(0, 5);
    const bottomRowItems = [...GALLERY_ITEMS.slice(1, 6)];

    return (
        <section
            id="galeri"
            ref={galleryRef}
            className="section-block relative z-0 flex min-h-[85vh] w-full flex-col justify-center gap-10 overflow-x-clip bg-[var(--sec-gallery-bg)] py-20 text-[var(--sec-gallery-text)] md:py-24"
        >
            {/* Compact Header */}
            <div className="relative z-20 mx-auto w-full max-w-7xl px-4 md:px-10">
                <div className="mb-2 max-w-xl">
                    <p className="type-eyebrow text-[var(--text-eyebrow)]">
                        Galeri Suasana
                    </p>
                    <h2 className="type-h2 mt-3">
                        Sudut ruang.
                    </h2>
                    <p className="mt-3 max-w-[46ch] text-base leading-[1.65] text-[var(--text-secondary)] md:text-[17px]">
                        Potret sudut kedai dari cahaya pagi hingga lampu malam menyala.
                    </p>
                </div>
            </div>

            {/* Dual-Row Opposing Kinetic Strip */}
            <div className="relative z-20 flex flex-col gap-4 md:gap-5">
                {/* Row 1 (Top): Moves Left on Scroll */}
                <div className="overflow-x-auto px-4 snap-x snap-mandatory md:overflow-hidden md:px-0">
                    <motion.div
                        style={shouldReduceMotion ? undefined : { x: topRowX }}
                        className="flex gap-4 will-change-transform md:gap-5"
                    >
                        {topRowItems.map((item, index) => (
                            <StripPhotoCard
                                key={`top-${item.id}`}
                                item={item}
                                isWide={index % 2 === 0}
                            />
                        ))}
                    </motion.div>
                </div>

                {/* Row 2 (Bottom): Moves Right on Scroll */}
                <div className="overflow-x-auto px-4 snap-x snap-mandatory md:overflow-hidden md:px-0">
                    <motion.div
                        style={shouldReduceMotion ? undefined : { x: bottomRowX }}
                        className="flex gap-4 will-change-transform md:gap-5"
                    >
                        {bottomRowItems.map((item, index) => (
                            <StripPhotoCard
                                key={`bot-${item.id}`}
                                item={item}
                                isWide={index % 2 === 1}
                            />
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
