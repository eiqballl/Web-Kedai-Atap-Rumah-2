"use client";

import { useCallback, useEffect, useRef } from "react";
import type { RefObject } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { MODAL_SPRING, MODAL_TRANSITION } from "@/lib/motion";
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

export function MenuModal({ item, onClose, returnFocusRef }: MenuModalProps) {
    const dialogRef = useRef<HTMLDivElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const pushedHistoryRef = useRef(false);
    const shouldReduceMotion = useReducedMotion();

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
            window.removeEventListener("popstate", handlePopState);
            window.removeEventListener("keydown", handleKeyDown);
            returnTarget?.focus();
        };
    }, [item, onClose, handleClose, returnFocusRef]);

    return (
        <AnimatePresence>
            {item ? (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="menu-modal-title"
                    className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
                >
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={MODAL_TRANSITION}
                        onClick={handleClose}
                        className="absolute inset-0 bg-[var(--sec-gallery-bg)]/70 backdrop-blur-xs"
                    />

                    <motion.div
                        ref={dialogRef}
                        initial={
                            shouldReduceMotion
                                ? { opacity: 0 }
                                : { opacity: 0, y: 40, scale: 0.96 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={
                            shouldReduceMotion
                                ? { opacity: 0 }
                                : { opacity: 0, y: 32, scale: 0.96 }
                        }
                        transition={shouldReduceMotion ? MODAL_TRANSITION : MODAL_SPRING}
                        className="pb-safe relative z-10 w-full max-w-lg overflow-hidden rounded-t-2xl border border-[var(--border-hairline)] bg-[var(--sec-menu-bg)] text-[var(--sec-menu-text)] will-change-transform sm:rounded-2xl"
                    >
                        {item.image ? (
                            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-hairline)]">
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 512px"
                                    className="object-cover"
                                />
                            </div>
                        ) : null}

                        <motion.button
                            ref={closeButtonRef}
                            type="button"
                            whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                            onClick={handleClose}
                            aria-label="Tutup detail menu"
                            className="absolute top-4 right-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--sec-menu-bg)]/90 text-[var(--sec-menu-text)] backdrop-blur-md transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sec-menu-accent)]"
                        >
                            <X className="h-5 w-5" aria-hidden="true" />
                        </motion.button>

                        <div className="p-6 sm:p-8">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-eyebrow)] md:text-[12px]">
                                        {item.category}
                                    </p>
                                    <h3
                                        id="menu-modal-title"
                                        className="mt-2 font-display text-[1.375rem] font-semibold tracking-tight sm:text-2xl"
                                    >
                                        {item.name}
                                    </h3>
                                </div>

                                <span className="shrink-0 pt-1 text-lg font-semibold tabular-nums text-[var(--sec-menu-accent)]">
                                    {formatRupiah(item.price)}
                                </span>
                            </div>

                            <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.6] text-[var(--text-secondary)]">
                                {item.description}
                            </p>

                            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[var(--border-hairline)] pt-6 sm:grid-cols-2">
                                {item.temperatureOptions &&
                                item.temperatureOptions.length > 0 ? (
                                    <div>
                                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-eyebrow)]">
                                            Penyajian
                                        </p>
                                        <p className="mt-1 text-sm font-medium">
                                            {item.temperatureOptions.join(" / ")}
                                        </p>
                                    </div>
                                ) : null}

                                <div>
                                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-eyebrow)]">
                                        Info alergen
                                    </p>
                                    <p className="mt-1 text-sm font-medium">
                                        {item.allergens && item.allergens.length > 0
                                            ? item.allergens.join(", ")
                                            : "Tidak ada alergen utama tercatat"}
                                    </p>
                                </div>
                            </div>

                            {item.isExample ? (
                                <p className="mt-6 text-xs text-[var(--text-eyebrow)]">
                                    Data contoh — detail menu menunggu konfirmasi pemilik.
                                </p>
                            ) : null}
                        </div>
                    </motion.div>
                </div>
            ) : null}
        </AnimatePresence>
    );
}
