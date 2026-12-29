"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme, type ThemeMode } from "@/components/providers/ThemeProvider";
import { ThemeCrossfadeImage } from "@/components/ui/ThemeCrossfadeImage";
import { CAFE_INFO } from "@/data/info";
import { INDICATOR_TRANSITION } from "@/lib/motion";
import { getOpeningStatusWita } from "@/lib/time";

interface SpecItem {
    label: string;
    value: string;
}

const EDITORIAL_SPECS: readonly SpecItem[] = [
    { label: "BIJI", value: "Lokal pilihan, sangrai harian" },
    { label: "RUANG", value: "Indoor lega & teras terbuka" },
    { label: "AREA", value: "Samarinda Ulu, tiap hari" },
] as const;

export function Ambience() {
    const { theme } = useTheme();
    const shouldReduceMotion = useReducedMotion();
    const status = useMemo(() => getOpeningStatusWita(CAFE_INFO.schedule), []);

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
            ? "Pagi hingga sore — meja terang dekat jendela untuk fokus & nugas."
            : "Senja hingga malam — lampu teras hangat untuk obrolan santai.";

    return (
        <section
            id="suasana"
            className="section-block relative z-0 flex min-h-[92svh] w-full items-center overflow-hidden bg-[var(--sec-ambience-bg)] px-4 py-16 text-[var(--sec-ambience-text)] md:px-10 md:py-20"
        >
            {/* Subtle Matte Paper Grain */}
            <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-[0.03]"
            >
                <filter id="ambience-grain">
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.8"
                        numOctaves="3"
                        stitchTiles="stitch"
                    />
                </filter>
                <rect width="100%" height="100%" filter="url(#ambience-grain)" />
            </svg>

            <div className="relative z-20 mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
                {/* Left Column (5 cols): Editorial Cup Anchor + Time Rhythm Index */}
                <div className="relative flex flex-col justify-between lg:col-span-5">
                    {/* Faint Editorial Typography & 1px Ring Behind CupStage */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none relative flex min-h-[220px] flex-1 items-center justify-center select-none lg:min-h-[280px]"
                    >
                        <span className="font-display text-[clamp(5.5rem,12vw,10rem)] leading-none font-bold tracking-[-0.04em] text-white/[0.04]">
                            01
                        </span>
                        <div className="absolute h-56 w-56 rounded-full border border-white/[0.10] md:h-72 md:w-72" />
                    </div>

                    {/* Compact Editorial Time Index */}
                    <div className="border-t border-white/15 pt-4">
                        <dl className="space-y-2.5 text-[14px] md:text-[15px]">
                            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                                <dt className="font-semibold tabular-nums text-[var(--sec-ambience-accent)]">
                                    08:00 – 16:00
                                </dt>
                                <dd className="text-[var(--text-secondary)]">
                                    Cahaya alami &amp; seduhan pagi
                                </dd>
                            </div>
                            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                                <dt className="font-semibold tabular-nums text-[var(--sec-ambience-accent)]">
                                    17:00 – 23:00
                                </dt>
                                <dd className="text-[var(--text-secondary)]">
                                    Temaram teras &amp; obrolan malam
                                </dd>
                            </div>
                        </dl>
                    </div>
                </div>

                {/* Right Column (7 cols): Headline + Interactive "Dua Wajah" Photo Stage + 3-Col Specs */}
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
                            Pencahayaan alami yang lega di siang hari berganti temaram
                            lampu teras saat senja turun di Samarinda.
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
                                role="tablist"
                                aria-label="Pilih suasana foto Siang atau Malam"
                                className="flex items-center gap-5"
                            >
                                {(["day", "night"] as const).map((mode) => {
                                    const isActive = activeFace === mode;
                                    const label = mode === "day" ? "SIANG" : "MALAM";
                                    return (
                                        <button
                                            key={mode}
                                            type="button"
                                            role="tab"
                                            aria-selected={isActive}
                                            onClick={() => handleSelectFace(mode)}
                                            className={`relative min-h-[36px] px-1 py-1 text-[13px] font-semibold tracking-[0.1em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sec-ambience-accent)] md:text-[14px] ${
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

                    {/* 3-Column Minimalist Hairline Specs */}
                    <div className="mt-5 grid grid-cols-1 gap-4 border-t border-white/15 pt-4 sm:grid-cols-3 sm:gap-6">
                        {EDITORIAL_SPECS.map((spec) => (
                            <div key={spec.label}>
                                <p className="type-eyebrow text-[var(--sec-ambience-accent)]">
                                    {spec.label}
                                </p>
                                <p className="mt-1 text-[14px] leading-snug text-[var(--text-secondary)] md:text-[15px]">
                                    {spec.value}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
