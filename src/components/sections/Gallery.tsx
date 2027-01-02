"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "@/components/providers/ThemeProvider";
import { ThemeCrossfadeImage } from "@/components/ui/ThemeCrossfadeImage";
import { GALLERY_ITEMS } from "@/data/gallery";

function subscribeReducedMotion(callback: () => void) {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    media.addEventListener("change", callback);
    return () => media.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot(): boolean {
    return false;
}

function subscribeNoop() {
    return () => {
        // Static capability snapshot; runtime failures are reported by the gallery.
    };
}

let cachedWebglSupport: boolean | undefined;

function getWebglSnapshot(): boolean {
    if (cachedWebglSupport !== undefined) return cachedWebglSupport;
    try {
        const canvas = document.createElement("canvas");
        const gl = canvas.getContext("webgl2");
        cachedWebglSupport = Boolean(gl);
        gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
        cachedWebglSupport = false;
    }
    return cachedWebglSupport;
}

function getWebglServerSnapshot(): boolean | null {
    return null;
}

let cachedDisplayFont: string | undefined;

function getDisplayFontSnapshot(): string {
    if (typeof window === "undefined") return "Georgia, serif";
    if (cachedDisplayFont) return cachedDisplayFont;
    const family = window
        .getComputedStyle(document.documentElement)
        .getPropertyValue("--font-playfair")
        .trim();
    cachedDisplayFont = family || "Georgia, serif";
    return cachedDisplayFont;
}

function getDisplayFontServerSnapshot(): string {
    return "Georgia, serif";
}

const CircularGallery = dynamic(
    () => import("@/components/ui/CircularGallery/CircularGallery"),
    {
        ssr: false,
        loading: () => (
            <div
                aria-hidden="true"
                className="h-full w-full animate-pulse rounded-2xl bg-[var(--sec-gallery-text)]/10"
            />
        ),
    }
);

function GallerySkeleton() {
    return (
        <div
            aria-hidden="true"
            className="h-full w-full animate-pulse rounded-2xl bg-[var(--sec-gallery-text)]/10"
        />
    );
}

function ScrollSnapFallback() {
    return (
        <div className="relative z-20 w-full">
            <div
                role="region"
                aria-label="Galeri suasana, geser horizontal"
                tabIndex={0}
                className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sec-gallery-accent)] md:gap-5 md:px-10"
            >
                {GALLERY_ITEMS.map((item) => (
                    <figure
                        key={item.id}
                        className="w-[80vw] max-w-[440px] shrink-0 snap-start overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-black/10 sm:w-[360px] md:w-[420px]"
                    >
                        <div className="relative aspect-[4/3] w-full">
                            <ThemeCrossfadeImage
                                daySrc={item.daySrc}
                                nightSrc={item.nightSrc}
                                alt={item.alt}
                                sizes="(max-width: 768px) 80vw, 420px"
                                className="h-full w-full"
                            />
                        </div>
                        <figcaption className="flex flex-col gap-1 p-4">
                            <span className="font-display text-lg font-semibold text-[var(--sec-gallery-text)]">
                                {item.title}
                            </span>
                            <span className="text-[13px] leading-relaxed text-[var(--sec-gallery-text)]/80 md:text-[14px]">
                                {item.caption}
                            </span>
                        </figcaption>
                    </figure>
                ))}
            </div>
            <p className="mt-3 px-4 text-[12px] leading-relaxed text-[var(--sec-gallery-text)]/75 md:px-10">
                Tampilan galeri sederhana aktif karena gerak dikurangi atau WebGL tidak
                tersedia. Geser ke samping untuk melihat foto lain.
            </p>
        </div>
    );
}

export function Gallery() {
    const { isNight } = useTheme();
    const prefersReducedMotion = useSyncExternalStore(
        subscribeReducedMotion,
        getReducedMotionSnapshot,
        getReducedMotionServerSnapshot
    );
    const webglAvailable = useSyncExternalStore(
        subscribeNoop,
        getWebglSnapshot,
        getWebglServerSnapshot
    );
    const displayFont = useSyncExternalStore(
        subscribeNoop,
        getDisplayFontSnapshot,
        getDisplayFontServerSnapshot
    );
    const [webglFailed, setWebglFailed] = useState(false);

    const galleryItems = useMemo(
        () =>
            GALLERY_ITEMS.map((item) => ({
                image: isNight ? item.nightSrc : item.daySrc,
                text: item.title,
                alt: item.alt,
            })),
        [isNight]
    );

    const isChecking = webglAvailable === null;
    const showFallback =
        !isChecking &&
        (prefersReducedMotion || webglAvailable === false || webglFailed);

    return (
        <section
            id="galeri"
            className="section-block relative z-0 flex min-h-[85vh] w-full flex-col justify-center gap-8 overflow-x-clip bg-[var(--sec-gallery-bg)] py-20 text-[var(--sec-gallery-text)] md:gap-10 md:py-24"
        >
            {/* Compact Header */}
            <div className="relative z-20 mx-auto w-full max-w-7xl px-4 md:px-10">
                <div className="mb-2 max-w-xl">
                    <p className="type-eyebrow text-[var(--text-eyebrow)]">
                        Galeri Suasana · Data Contoh
                    </p>
                    <h2 className="type-h2 mt-3">Sudut ruang.</h2>
                    <p className="mt-3 max-w-[46ch] text-base leading-[1.65] text-[var(--text-secondary)] md:text-[17px]">
                        Potret sudut kedai dari cahaya pagi hingga lampu malam menyala.
                    </p>
                </div>
            </div>

            {/* Interactive Circular Gallery (WebGL) with accessible scroll-snap fallback */}
            <div className="relative z-20 h-[420px] w-full sm:h-[460px] md:h-[540px]">
                {isChecking ? (
                    <GallerySkeleton />
                ) : showFallback ? (
                    <ScrollSnapFallback />
                ) : (
                    <CircularGallery
                        items={galleryItems}
                        bend={3}
                        textColor={isNight ? "#EDE6DB" : "#F4EFE6"}
                        borderRadius={0.06}
                        font={`600 30px ${displayFont}`}
                        scrollSpeed={2}
                        scrollEase={0.06}
                        itemSize={1}
                        itemAspect={1.15}
                        gap={0.24}
                        wave={1}
                        fadeEdges={0.1}
                        shadow={0.25}
                        grayscale={false}
                        showTitles
                        snap
                        autoScroll={0}
                        onError={() => setWebglFailed(true)}
                    />
                )}
            </div>
        </section>
    );
}
