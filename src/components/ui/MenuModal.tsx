"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import type { RefObject } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { EDITORIAL_EASE, MODAL_TRANSITION } from "@/lib/motion";
import type { MenuItem } from "@/types";

interface MenuModalProps {
    item: MenuItem | null;
    onClose: () => void;
    returnFocusRef?: RefObject<HTMLButtonElement | null>;
}

function formatRupiah(amount: number): string {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
}

const SHARED_PHOTO_SPRING = {
    type: "spring",
    stiffness: 260,
    damping: 28,
    mass: 0.9,
} as const;

const emptySubscribe = () => () => {};

export function MenuModal({ item, onClose, returnFocusRef }: MenuModalProps) {
    const dialogRef = useRef<HTMLDivElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const pushedHistoryRef = useRef(false);
    const shouldReduceMotion = useReducedMotion();
    const isClient = useSyncExternalStore(
        emptySubscribe,
        () => true,
        () => false
    );

    const handleClose = useCallback(() => {
        if (pushedHistoryRef.current) {
            pushedHistoryRef.current = false;
            window.history.back();
            return;
        }
        onClose();
    }, [onClose]);

    useEffect(() => {
        if (!item) {
            return;
        }

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const returnTarget = returnFocusRef?.current ?? null;
        closeButtonRef.current?.focus();

        if (!pushedHistoryRef.current) {
            window.history.pushState({ kedaiModal: item.id }, "");
            pushedHistoryRef.current = true;
        }

        const handlePopState = () => {
            pushedHistoryRef.current = false;
            onClose();
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.preventDefault();
                handleClose();
                return;
            }

            if (event.key === "Tab" && dialogRef.current) {
                const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
                    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                );
                if (focusables.length === 0) {
                    return;
                }
                const first = focusables[0];
                const last = focusables[focusables.length - 1];

                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
        };

        window.addEventListener("popstate", handlePopState);
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("popstate", handlePopState);
            window.removeEventListener("keydown", handleKeyDown);
            returnTarget?.focus();
        };
    }, [item, onClose, handleClose, returnFocusRef]);

    if (!isClient) {
        return null;
    }

    return createPortal(
        <AnimatePresence>
            {item ? (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="menu-modal-title"
                    className="fixed inset-0 z-[60]"
                >
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, transition: { duration: 0.2 } }}
                        transition={MODAL_TRANSITION}
                        onClick={handleClose}
                        className="fixed inset-0 z-[60] bg-[var(--sec-gallery-bg)]/70 backdrop-blur-[2px]"
                    />

                    {/* Right-Side Drawer (half page on md+) */}
                    <div
                        ref={dialogRef}
                        className="pb-safe fixed top-0 right-0 z-[70] flex h-dvh w-full flex-col overflow-hidden text-[var(--sec-menu-text)] md:w-1/2"
                    >
                        {/* Drawer Surface fades in slightly after photo lifts off */}
                        <motion.div
                            aria-hidden="true"
                            initial={{ opacity: 0 }}
                            animate={{
                                opacity: 1,
                                transition: {
                                    duration: 0.3,
                                    delay: shouldReduceMotion ? 0 : 0.14,
                                    ease: EDITORIAL_EASE,
                                },
                            }}
                            exit={{
                                opacity: 0,
                                transition: { duration: 0.15, ease: EDITORIAL_EASE },
                            }}
                            className="pointer-events-none absolute inset-0 border-l border-[var(--border-hairline)] bg-[var(--sec-menu-bg)] shadow-2xl"
                        />

                        {/* Shared Element Floating Dish Photo */}
                        {item.image ? (
                            <motion.div
                                layoutId={
                                    shouldReduceMotion
                                        ? undefined
                                        : `dish-photo-${item.id}`
                                }
                                initial={shouldReduceMotion ? { opacity: 0 } : false}
                                animate={shouldReduceMotion ? { opacity: 1 } : undefined}
                                exit={shouldReduceMotion ? { opacity: 0 } : undefined}
                                transition={
                                    shouldReduceMotion
                                        ? MODAL_TRANSITION
                                        : SHARED_PHOTO_SPRING
                                }
                                style={{ borderRadius: "0px 0px 16px 16px" }}
                                className="relative z-[75] h-[46svh] min-h-[260px] max-h-[480px] w-full shrink-0 overflow-hidden border-b border-[var(--border-hairline)] shadow-md"
                            >
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-cover"
                                />
                            </motion.div>
                        ) : null}

                        {/* Close Button */}
                        <motion.button
                            ref={closeButtonRef}
                            type="button"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                                transition: {
                                    duration: 0.25,
                                    delay: shouldReduceMotion ? 0 : 0.16,
                                },
                            }}
                            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
                            whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                            onClick={handleClose}
                            aria-label="Tutup detail menu"
                            className="absolute top-4 right-4 z-[80] inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--sec-menu-bg)]/90 text-[var(--sec-menu-text)] backdrop-blur-md transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sec-menu-accent)]"
                        >
                            <X className="h-5 w-5" aria-hidden="true" />
                        </motion.button>

                        {/* Staggered Drawer Content */}
                        <div className="relative z-[75] flex flex-1 flex-col overflow-y-auto p-6 sm:p-8">
                            <motion.div
                                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                    transition: {
                                        duration: 0.35,
                                        delay: shouldReduceMotion ? 0 : 0.16,
                                        ease: EDITORIAL_EASE,
                                    },
                                }}
                                exit={{
                                    opacity: 0,
                                    y: shouldReduceMotion ? 0 : 8,
                                    transition: { duration: 0.15 },
                                }}
                                className="flex items-start justify-between gap-4"
                            >
                                <div>
                                    <p className="type-eyebrow text-[var(--text-eyebrow)]">
                                        {item.category}
                                    </p>
                                    <h3
                                        id="menu-modal-title"
                                        className="mt-2 font-display text-2xl leading-tight font-semibold tracking-tight sm:text-[28px]"
                                    >
                                        {item.name}
                                    </h3>
                                </div>

                                <span className="shrink-0 pt-1 text-lg font-semibold tabular-nums text-[var(--sec-menu-accent)] md:text-xl">
                                    {formatRupiah(item.price)}
                                </span>
                            </motion.div>

                            <motion.p
                                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                    transition: {
                                        duration: 0.35,
                                        delay: shouldReduceMotion ? 0 : 0.22,
                                        ease: EDITORIAL_EASE,
                                    },
                                }}
                                exit={{
                                    opacity: 0,
                                    y: shouldReduceMotion ? 0 : 8,
                                    transition: { duration: 0.15 },
                                }}
                                className="mt-4 max-w-[46ch] text-base leading-[1.65] text-[var(--text-secondary)] md:text-[17px]"
                            >
                                {item.description}
                            </motion.p>

                            <motion.div
                                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                    transition: {
                                        duration: 0.35,
                                        delay: shouldReduceMotion ? 0 : 0.28,
                                        ease: EDITORIAL_EASE,
                                    },
                                }}
                                exit={{
                                    opacity: 0,
                                    y: shouldReduceMotion ? 0 : 8,
                                    transition: { duration: 0.15 },
                                }}
                                className="mt-8 grid grid-cols-1 gap-4 border-t border-[var(--border-hairline)] pt-6 sm:grid-cols-2"
                            >
                                {item.temperatureOptions &&
                                item.temperatureOptions.length > 0 ? (
                                    <div>
                                        <p className="type-eyebrow text-[var(--text-eyebrow)]">
                                            Penyajian
                                        </p>
                                        <p className="mt-1.5 text-[15px] font-medium md:text-base">
                                            {item.temperatureOptions.join(" / ")}
                                        </p>
                                    </div>
                                ) : null}

                                <div>
                                    <p className="type-eyebrow text-[var(--text-eyebrow)]">
                                        Info alergen
                                    </p>
                                    <p className="mt-1.5 text-[15px] font-medium md:text-base">
                                        {item.allergens && item.allergens.length > 0
                                            ? item.allergens.join(", ")
                                            : "Tidak ada alergen utama tercatat"}
                                    </p>
                                </div>
                            </motion.div>

                            {item.isExample ? (
                                <motion.p
                                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                                    animate={{
                                        opacity: 1,
                                        y: 0,
                                        transition: {
                                            duration: 0.35,
                                            delay: shouldReduceMotion ? 0 : 0.34,
                                            ease: EDITORIAL_EASE,
                                        },
                                    }}
                                    exit={{
                                        opacity: 0,
                                        transition: { duration: 0.15 },
                                    }}
                                    className="mt-auto pt-8 text-[13px] text-[var(--text-eyebrow)] md:text-[14px]"
                                >
                                    Data contoh — detail menu menunggu konfirmasi pemilik.
                                </motion.p>
                            ) : null}
                        </div>
                    </div>
                </div>
            ) : null}
        </AnimatePresence>,
        document.body
    );
}
