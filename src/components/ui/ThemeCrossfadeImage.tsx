"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTheme, type ThemeMode } from "@/components/providers/ThemeProvider";

interface ThemeCrossfadeImageProps {
    daySrc: string;
    nightSrc: string;
    alt: string;
    sizes?: string;
    priority?: boolean;
    className?: string;
    imageClassName?: string;
    forceTheme?: ThemeMode;
}

export function ThemeCrossfadeImage({
    daySrc,
    nightSrc,
    alt,
    sizes = "100vw",
    priority = false,
    className = "",
    imageClassName = "object-cover",
    forceTheme,
}: ThemeCrossfadeImageProps) {
    const { isNight } = useTheme();
    const [pairReady, setPairReady] = useState(false);

    useEffect(() => {
        const timer = window.setTimeout(() => {
            setPairReady(true);
        }, 120);
        return () => window.clearTimeout(timer);
    }, []);

    const effectiveNight = forceTheme ? forceTheme === "night" : isNight;
    const showDay = !effectiveNight;
    const showNight = effectiveNight;

    return (
        <div
            className={`relative overflow-hidden bg-[var(--border-subtle)] ${className}`}
        >
            <div
                style={
                    forceTheme
                        ? {
                              opacity: showDay ? 1 : 0,
                              transform: showDay ? "scale(1)" : "scale(1.03)",
                              transition:
                                  "opacity 650ms cubic-bezier(0.22, 1, 0.36, 1), transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
                          }
                        : undefined
                }
                className={`${forceTheme ? "" : "theme-layer-day"} absolute inset-0 will-change-transform`}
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
                style={
                    forceTheme
                        ? {
                              opacity: showNight ? 1 : 0,
                              transform: showNight ? "scale(1)" : "scale(1.03)",
                              transition:
                                  "opacity 650ms cubic-bezier(0.22, 1, 0.36, 1), transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
                          }
                        : undefined
                }
                className={`${forceTheme ? "" : "theme-layer-night"} absolute inset-0 will-change-transform`}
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
