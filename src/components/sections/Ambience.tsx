"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme, type ThemeMode } from "@/components/providers/ThemeProvider";
import { ThemeCrossfadeImage } from "@/components/ui/ThemeCrossfadeImage";
import { CAFE_INFO } from "@/data/info";
import { INDICATOR_TRANSITION } from "@/lib/motion";
import { getOpeningStatusWita } from "@/lib/time";

export function Ambience() {
    const { theme } = useTheme();
    const shouldReduceMotion = useReducedMotion();
    const status = useMemo(() => getOpeningStatusWita(CAFE_INFO.schedule), []);
    const weekdayHours = CAFE_INFO.schedule[0];

    // Track local face override paired with the global theme that was active when clicked
    const [faceOverride, setFaceOverride] = useState<{
        mode: ThemeMode;
        baseGlobal: ThemeMode;
    } | null>(null);

    const activeFace: ThemeMode =
        faceOverride && faceOverride.baseGlobal === theme
            ? faceOverride.mode
            : theme;

    const handleSelectFace = (mode: ThemeMode) => {
        setFaceOverride({ mode, baseGlobal: theme });
    };

    const photoCaption =
        activeFace === "day"
            ? "Contoh suasana siang hari di kedai."
            : "Contoh suasana malam hari di kedai.";

    return (
        <section
            id="suasana"
            className="section-block relative z-0 flex min-h-[92svh] w-full items-center overflow-hidden bg-[var(--sec-ambience-bg)] px-4 py-16 text-[var(--sec-ambience-text)] md:px-10 md:py-20"
        >
            <div className="relative z-20 mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
                {/* Left Column (5 cols): Editorial Cup Anchor + Operating Hours */}
                <div className="relative flex flex-col justify-end lg:col-span-5">
                    {/* Compact Operating Hours */}
                    <div className="border-t border-white/15 pt-4">
                        <dl className="space-y-1.5 text-[14px] md:text-[15px]">
                            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                                <dt className="font-semibold tabular-nums text-[var(--sec-ambience-accent)]">
                                    {weekdayHours?.open} – {weekdayHours?.close}
                                </dt>
                                <dd className="text-[var(--text-secondary)]">
                                    Jam buka WITA (Data Contoh)
                                </dd>
                            </div>
                        </dl>
                    </div>
                </div>

                {/* Right Column (7 cols): Headline + Interactive "Dua Wajah" Photo Stage + Area Note */}
                <div className="flex flex-col justify-between lg:col-span-7">
                    <div>
                        <div className="type-eyebrow inline-flex items-center gap-2 text-[var(--text-eyebrow)] tabular-nums">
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

                        <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.04] font-semibold tracking-[-0.025em]">
                            Dua wajah dalam satu atap.
                        </h2>

                        <p className="mt-2.5 max-w-[48ch] text-[15px] leading-[1.55] text-[var(--text-secondary)] md:text-base">
                            Bandingkan foto contoh suasana kedai saat siang dan malam
                            lewat pilihan di bawah.
                        </p>
                    </div>

                    {/* Interactive "Dua Wajah" Photo Stage */}
                    <div className="mt-5">
                        <div className="flex items-center justify-between border-b border-white/15 pb-2">
                            <span className="type-eyebrow text-[var(--text-eyebrow)]">
                                Pratinjau Suasana
                            </span>

                            {/* Segmented Toggle SIANG / MALAM with layoutId */}
                            <div
                                role="group"
                                aria-label="Pilih suasana foto Siang atau Malam"
                                className="flex items-center gap-3"
                            >
                                {(["day", "night"] as const).map((mode) => {
                                    const isActive = activeFace === mode;
                                    const label = mode === "day" ? "SIANG" : "MALAM";
                                    return (
                                        <button
                                            key={mode}
                                            type="button"
                                            aria-pressed={isActive}
                                            onClick={() => handleSelectFace(mode)}
                                            className={`relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-1 py-1 text-[13px] font-semibold tracking-[0.1em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sec-ambience-accent)] md:text-[14px] ${
                                                isActive
                                                    ? "text-[var(--sec-ambience-text)]"
                                                    : "text-[var(--text-eyebrow)] hover:text-[var(--sec-ambience-text)]"
                                            }`}
                                        >
                                            <span>{label}</span>
                                            {isActive ? (
                                                <motion.span
                                                    layoutId="ambience-face"
                                                    transition={
                                                        shouldReduceMotion
                                                            ? { duration: 0 }
                                                            : INDICATOR_TRANSITION
                                                    }
                                                    className="absolute inset-x-0 bottom-0 h-0.5 bg-[var(--sec-ambience-accent)]"
                                                />
                                            ) : null}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="relative mt-3 h-[200px] w-full overflow-hidden rounded-sm sm:h-[240px] lg:h-[270px]">
                            <ThemeCrossfadeImage
                                daySrc={CAFE_INFO.ambiencePhoto.daySrc}
                                nightSrc={CAFE_INFO.ambiencePhoto.nightSrc}
                                alt={CAFE_INFO.ambiencePhoto.alt}
                                forceTheme={activeFace}
                                sizes="(max-width: 1024px) 100vw, 58vw"
                                className="h-full w-full"
                            />
                        </div>

                        <p className="mt-2.5 text-[13px] leading-relaxed text-[var(--text-secondary)] md:text-[14px]">
                            {photoCaption}
                        </p>
                    </div>

                    {/* Minimalist Hairline Area Note */}
                    <div className="mt-5 border-t border-white/15 pt-4">
                        <p className="type-eyebrow text-[var(--sec-ambience-accent)]">
                            AREA
                        </p>
                        <p className="mt-1 text-[14px] leading-snug text-[var(--text-secondary)] md:text-[15px]">
                            Samarinda Ulu, tiap hari
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
