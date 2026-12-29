"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTheme } from "@/components/providers/ThemeProvider";

interface ThemeCrossfadeImageProps {
    daySrc: string;
    nightSrc: string;
    alt: string;
    sizes?: string;
    priority?: boolean;
    className?: string;
    imageClassName?: string;
}

export function ThemeCrossfadeImage({
    daySrc,
    nightSrc,
    alt,
    sizes = "100vw",
    priority = false,
    className = "",
    imageClassName = "object-cover",
}: ThemeCrossfadeImageProps) {
    const { isNight } = useTheme();
    const [pairReady, setPairReady] = useState(false);

    useEffect(() => {
        const timer = window.setTimeout(() => {
            setPairReady(true);
        }, 120);
        return () => window.clearTimeout(timer);
    }, []);

    const showDay = !isNight;
    const showNight = isNight;

    return (
        <div
            className={`relative overflow-hidden bg-[var(--border-subtle)] ${className}`}
        >
            <div
                className="theme-layer-day absolute inset-0 will-change-transform"
                aria-hidden={!showDay}
            >
                {(showDay || pairReady) ? (
                    <Image
                        src={daySrc}
                        alt={alt}
                        fill
                        sizes={sizes}
                        priority={priority && showDay}
                        loading={priority && showDay ? "eager" : "lazy"}
                        className={imageClassName}
                    />
                ) : null}
            </div>

            <div
                className="theme-layer-night absolute inset-0 will-change-transform"
                aria-hidden={!showNight}
            >
                {(showNight || pairReady) ? (
                    <Image
                        src={nightSrc}
                        alt={alt}
                        fill
                        sizes={sizes}
                        priority={priority && showNight}
                        loading={priority && showNight ? "eager" : "lazy"}
                        className={imageClassName}
                    />
                ) : null}
            </div>
        </div>
    );
}
