"use client";

import { useMemo } from "react";
import { ThemeCrossfadeImage } from "@/components/ui/ThemeCrossfadeImage";
import { GALLERY_ITEMS } from "@/data/gallery";
import { CAFE_INFO } from "@/data/info";
import { getOpeningStatusWita } from "@/lib/time";

export function Ambience() {
    const status = useMemo(() => getOpeningStatusWita(CAFE_INFO.schedule), []);
    const secondaryPhoto = GALLERY_ITEMS[0];

    return (
        <section
            id="suasana"
            className="section-block relative z-0 min-h-[85svh] w-full scroll-mt-16 bg-[var(--sec-ambience-bg)] px-4 py-24 text-[var(--sec-ambience-text)] md:px-10 md:py-32"
        >
            <div className="relative z-20 mx-auto max-w-7xl">
                {/* Right-aligned editorial block with >= 48px clearance (md:pl-12) from left cup */}
                <div className="md:ml-auto md:w-[50%] md:pl-12">
                    <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-eyebrow)] tabular-nums md:text-[12px]">
                        <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-full"
                            style={{
                                backgroundColor: status.isOpen
                                    ? "var(--status-open)"
                                    : "var(--status-closed)",
                            }}
                        />
                        <span suppressHydrationWarning>{status.label} · WITA</span>
                    </div>

                    <h2 className="mt-4 font-display text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[1.05] font-semibold tracking-[-0.025em]">
                        Dua wajah dalam satu atap.
                    </h2>

                    <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.6] text-[var(--text-secondary)] md:text-[16px]">
                        Pencahayaan alami yang lega di siang hari berganti temaram lampu
                        teras saat senja turun di Samarinda.
                    </p>

                    {/* 1-2 Inset ThemeCrossfadeImage Cards */}
                    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-12">
                        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--border-hairline)] sm:col-span-8">
                            <ThemeCrossfadeImage
                                daySrc={CAFE_INFO.ambiencePhoto.daySrc}
                                nightSrc={CAFE_INFO.ambiencePhoto.nightSrc}
                                alt={CAFE_INFO.ambiencePhoto.alt}
                                sizes="(max-width: 768px) 100vw, 38vw"
                                className="h-full w-full"
                            />
                        </div>

                        {secondaryPhoto ? (
                            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[var(--border-hairline)] sm:col-span-4 sm:aspect-auto">
                                <ThemeCrossfadeImage
                                    daySrc={secondaryPhoto.daySrc}
                                    nightSrc={secondaryPhoto.nightSrc}
                                    alt={secondaryPhoto.alt}
                                    sizes="(max-width: 768px) 100vw, 18vw"
                                    className="h-full w-full"
                                />
                            </div>
                        ) : null}
                    </div>
                </div>
            </div>
        </section>
    );
}
