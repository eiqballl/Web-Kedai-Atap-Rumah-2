"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useTheme } from "@/components/providers/ThemeProvider";
import { CROSSFADE_TRANSITION } from "@/lib/motion";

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

    return (
        <div className={`relative overflow-hidden ${className}`}>
            <motion.div
                initial={false}
                animate={{
                    opacity: isNight ? 0 : 1,
                    scale: isNight ? 1.03 : 1,
                }}
                transition={CROSSFADE_TRANSITION}
                className="absolute inset-0 will-change-transform"
                aria-hidden={isNight}
            >
                <Image
                    src={daySrc}
                    alt={alt}
                    fill
                    sizes={sizes}
                    priority={priority}
                    className={imageClassName}
                />
            </motion.div>

            <motion.div
                initial={false}
                animate={{
                    opacity: isNight ? 1 : 0,
                    scale: isNight ? 1 : 1.03,
                }}
                transition={CROSSFADE_TRANSITION}
                className="absolute inset-0 will-change-transform"
                aria-hidden={!isNight}
            >
                <Image
                    src={nightSrc}
                    alt={alt}
                    fill
                    sizes={sizes}
                    priority={priority}
                    className={imageClassName}
                />
            </motion.div>
        </div>
    );
}
