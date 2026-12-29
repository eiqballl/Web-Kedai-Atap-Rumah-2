"use client";

import { useEffect, useRef } from "react";
import type { MouseEvent } from "react";
import Image from "next/image";
import {
    AnimatePresence,
    motion,
    useMotionValue,
    useReducedMotion,
    useSpring,
} from "framer-motion";
import { EDITORIAL_EASE, TILT_SPRING } from "@/lib/motion";
import type { MenuItem } from "@/types";

interface OrbitalDishShowcaseProps {
    items: readonly MenuItem[];
    activeItemId: string;
    modalItemId?: string | null;
    enableSharedLayout?: boolean;
    onHoverOrSelect: (item: MenuItem) => void;
    onInteractionChange?: (interacting: boolean) => void;
    onOpenDetail: (item: MenuItem, trigger: HTMLButtonElement) => void;
    variant: "desktop" | "mobile";
}

interface ArcPose {
    x: number;
    y: number;
    scale: number;
    rotate: number;
    opacity: number;
    zIndex: number;
}

const DESKTOP_ARC: Record<number, ArcPose> = {
    [-2]: { x: -185, y: -138, scale: 0.55, rotate: -16, opacity: 0.52, zIndex: 10 },
    [-1]: { x: -128, y: -62, scale: 0.72, rotate: -9, opacity: 0.84, zIndex: 20 },
    [0]: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 30 },
    [1]: { x: 128, y: 62, scale: 0.72, rotate: 9, opacity: 0.84, zIndex: 20 },
    [2]: { x: 185, y: 138, scale: 0.55, rotate: 16, opacity: 0.52, zIndex: 10 },
};

const MOBILE_ARC: Record<number, ArcPose> = {
    [-2]: { x: -136, y: 26, scale: 0.5, rotate: -14, opacity: 0.45, zIndex: 10 },
    [-1]: { x: -88, y: 10, scale: 0.68, rotate: -7, opacity: 0.82, zIndex: 20 },
    [0]: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 30 },
    [1]: { x: 88, y: 10, scale: 0.68, rotate: 7, opacity: 0.82, zIndex: 20 },
    [2]: { x: 136, y: 26, scale: 0.5, rotate: 14, opacity: 0.45, zIndex: 10 },
};

function getCircularOffset(index: number, activeIndex: number, total: number): number {
    if (total <= 1) return 0;
    const half = Math.floor(total / 2);
    return ((index - activeIndex + total + half) % total) - half;
}

export function OrbitalDishShowcase({
    items,
    activeItemId,
    modalItemId = null,
    enableSharedLayout = false,
    onHoverOrSelect,
    onInteractionChange,
    onOpenDetail,
    variant,
}: OrbitalDishShowcaseProps) {
    const shouldReduceMotion = useReducedMotion();
    const isHoverCooldownRef = useRef(false);
    const cooldownTimerRef = useRef<number | null>(null);
    const rawTiltX = useMotionValue(0);
    const rawTiltY = useMotionValue(0);
    const tiltX = useSpring(rawTiltX, TILT_SPRING);
    const tiltY = useSpring(rawTiltY, TILT_SPRING);

    useEffect(() => {
        return () => {
            if (cooldownTimerRef.current !== null) {
                window.clearTimeout(cooldownTimerRef.current);
            }
        };
    }, []);

    if (items.length === 0) {
        return null;
    }

    const activeIndex = Math.max(
        0,
        items.findIndex((item) => item.id === activeItemId)
    );
    const activeItem = items[activeIndex] ?? items[0];
    const arcMap = variant === "desktop" ? DESKTOP_ARC : MOBILE_ARC;
    const isDesktop = variant === "desktop";

    const visibleDishes = items
        .map((item, index) => ({
            item,
            offset: getCircularOffset(index, activeIndex, items.length),
        }))
        .filter(({ offset }) => offset >= -2 && offset <= 2);

    const handleCenterPointerMove = (event: MouseEvent<HTMLButtonElement>) => {
        if (shouldReduceMotion || !isDesktop) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const relX = (event.clientX - rect.left) / rect.width - 0.5;
        const relY = (event.clientY - rect.top) / rect.height - 0.5;
        rawTiltY.set(relX * 8);
        rawTiltX.set(-relY * 8);
    };

    const handleCenterPointerLeave = () => {
        rawTiltX.set(0);
        rawTiltY.set(0);
    };

    const handleSecondaryHover = (item: MenuItem) => {
        if (isHoverCooldownRef.current) {
            return;
        }
        isHoverCooldownRef.current = true;
        if (cooldownTimerRef.current !== null) {
            window.clearTimeout(cooldownTimerRef.current);
        }
        cooldownTimerRef.current = window.setTimeout(() => {
            isHoverCooldownRef.current = false;
        }, 2000);
        onHoverOrSelect(item);
    };

    return (
        <div
            onMouseEnter={() => onInteractionChange?.(true)}
            onMouseLeave={() => onInteractionChange?.(false)}
            className={`relative flex flex-col items-center justify-center ${
                isDesktop ? "min-h-[520px] w-full" : "w-full overflow-hidden py-4"
            }`}
        >
            {/* Faint Editorial Watermark Behind Dishes */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-10 z-0 flex items-center justify-center overflow-hidden select-none"
            >
                <AnimatePresence mode="wait">
                    <motion.span
                        key={activeItem.id}
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                        animate={{ opacity: 0.06, y: 0 }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                        transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                        className="whitespace-nowrap font-display text-[clamp(3.2rem,8vw,6.5rem)] leading-none font-bold tracking-[-0.04em] uppercase"
                    >
                        {activeItem.category}
                    </motion.span>
                </AnimatePresence>
            </div>

            {/* Orbital Arc Stage + 1px Orbit Guide */}
            <div
                className={`relative z-10 flex items-center justify-center ${
                    isDesktop ? "h-[380px] w-full" : "h-[190px] w-full"
                }`}
            >
                {/* Thin Orbital Arc Path */}
                <svg
                    aria-hidden="true"
                    viewBox="0 0 500 380"
                    fill="none"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
                >
                    {isDesktop ? (
                        <path
                            d="M 40 30 Q 250 190 460 350"
                            stroke="currentColor"
                            strokeWidth="1"
                            strokeDasharray="4 6"
                        />
                    ) : (
                        <path
                            d="M 30 155 Q 250 75 470 155"
                            stroke="currentColor"
                            strokeWidth="1"
                            strokeDasharray="4 6"
                        />
                    )}
                </svg>

                <AnimatePresence initial={false} mode="popLayout">
                    {visibleDishes.map(({ item, offset }) => {
                        const pose = arcMap[offset] ?? arcMap[0];
                        const isCenter = offset === 0;

                        return (
                            <motion.button
                                key={item.id}
                                type="button"
                                data-orbital-center={isCenter ? "true" : undefined}
                                onMouseEnter={() => {
                                    if (!isCenter) {
                                        handleSecondaryHover(item);
                                    }
                                }}
                                onFocus={() => {
                                    if (!isCenter) {
                                        onHoverOrSelect(item);
                                    }
                                }}
                                onMouseMove={isCenter ? handleCenterPointerMove : undefined}
                                onMouseLeave={isCenter ? handleCenterPointerLeave : undefined}
                                onClick={(event) => {
                                    if (isCenter) {
                                        onOpenDetail(item, event.currentTarget);
                                    } else {
                                        onHoverOrSelect(item);
                                    }
                                }}
                                aria-label={
                                    isCenter
                                        ? `Lihat detail ${item.name}`
                                        : `Pilih ${item.name}`
                                }
                                initial={
                                    shouldReduceMotion
                                        ? { opacity: 0 }
                                        : {
                                              x: pose.x,
                                              y: pose.y,
                                              scale: pose.scale * 0.85,
                                              rotate: pose.rotate,
                                              opacity: 0,
                                          }
                                }
                                animate={
                                    shouldReduceMotion
                                        ? {
                                              x: pose.x,
                                              y: pose.y,
                                              scale: pose.scale,
                                              opacity: pose.opacity,
                                          }
                                        : {
                                              x: pose.x,
                                              y: pose.y,
                                              scale: pose.scale,
                                              rotate: pose.rotate,
                                              opacity: pose.opacity,
                                          }
                                }
                                whileHover={
                                    isCenter && !shouldReduceMotion
                                        ? { scale: 1.04 }
                                        : undefined
                                }
                                exit={
                                    shouldReduceMotion
                                        ? { opacity: 0 }
                                        : {
                                              scale: pose.scale * 0.8,
                                              opacity: 0,
                                          }
                                }
                                transition={{
                                    duration: shouldReduceMotion ? 0.15 : 0.55,
                                    ease: EDITORIAL_EASE,
                                }}
                                style={{
                                    zIndex: pose.zIndex,
                                    ...(isCenter && !shouldReduceMotion && isDesktop
                                        ? {
                                              rotateX: tiltX,
                                              rotateY: tiltY,
                                              transformPerspective: 800,
                                          }
                                        : undefined),
                                }}
                                className={`group absolute flex items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--sec-menu-bg)] will-change-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--sec-menu-accent)] ${
                                    isCenter
                                        ? "shadow-[0_24px_48px_rgba(20,16,12,0.24)]"
                                        : "shadow-[0_14px_30px_rgba(20,16,12,0.14)]"
                                } ${isDesktop ? "h-56 w-56" : "h-36 w-36"}`}
                            >
                                <div className="relative h-full w-full overflow-hidden rounded-full">
                                    {item.image &&
                                    !(enableSharedLayout && modalItemId === item.id) ? (
                                        <motion.div
                                            layoutId={
                                                enableSharedLayout && !shouldReduceMotion
                                                    ? `dish-photo-${item.id}`
                                                    : undefined
                                            }
                                            transition={{
                                                type: "spring",
                                                stiffness: 260,
                                                damping: 28,
                                                mass: 0.9,
                                            }}
                                            style={{ borderRadius: "9999px" }}
                                            className="relative h-full w-full overflow-hidden"
                                        >
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                sizes={isDesktop ? "224px" : "144px"}
                                                className="aspect-square object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none"
                                            />
                                        </motion.div>
                                    ) : null}
                                </div>
                            </motion.button>
                        );
                    })}
                </AnimatePresence>
            </div>

            {/* Active Dish Name Only */}
            <div className="relative z-20 mt-4 flex w-full max-w-sm flex-col items-center text-center">
                <AnimatePresence mode="wait">
                    <motion.p
                        key={activeItem.id}
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                        className="font-sans text-xl font-semibold tracking-tight md:text-[22px]"
                    >
                        {activeItem.name}
                    </motion.p>
                </AnimatePresence>
            </div>
        </div>
    );
}
