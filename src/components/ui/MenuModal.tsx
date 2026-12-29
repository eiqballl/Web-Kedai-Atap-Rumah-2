"use client";

import { useCallback, useEffect, useRef } from "react";
import type { RefObject } from "react";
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
                        className="absolute inset-0 bg-black/55"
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
                        className="pb-safe relative z-10 w-full max-w-lg rounded-t-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-2xl will-change-transform sm:rounded-2xl sm:p-7"
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <p className="text-sm font-semibold text-[var(--text-secondary)]">
                                    {item.category}
                                </p>
                                <h3
                                    id="menu-modal-title"
                                    className="mt-1 font-display text-2xl text-[var(--text-primary)]"
                                >
                                    {item.name}
                                </h3>
                            </div>

                            <button
                                ref={closeButtonRef}
                                type="button"
                                onClick={handleClose}
                                aria-label="Tutup detail menu"
                                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-control)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                            >
                                <X className="h-5 w-5" aria-hidden="true" />
                            </button>
                        </div>

                        <p className="mt-3 text-lg font-semibold tabular-nums text-[var(--accent)]">
                            {formatRupiah(item.price)}
                        </p>

                        <p className="mt-4 max-w-[65ch] text-base leading-[1.6] text-[var(--text-secondary)]">
                            {item.description}
                        </p>

                        {item.temperatureOptions && item.temperatureOptions.length > 0 ? (
                            <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                                <p className="text-sm font-semibold text-[var(--text-primary)]">
                                    Pilihan penyajian
                                </p>
                                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                                    {item.temperatureOptions.join(" / ")}
                                </p>
                            </div>
                        ) : null}

                        <div className="mt-4 border-t border-[var(--border-subtle)] pt-4">
                            <p className="text-sm font-semibold text-[var(--text-primary)]">
                                Info alergen
                            </p>
                            <p className="mt-1 text-sm text-[var(--text-secondary)]">
                                {item.allergens && item.allergens.length > 0
                                    ? item.allergens.join(", ")
                                    : "Tidak ada alergen utama yang tercatat"}
                            </p>
                        </div>

                        {item.isExample ? (
                            <p className="mt-5 text-xs text-[var(--text-secondary)]">
                                Data contoh — detail menu menunggu konfirmasi pemilik.
                            </p>
                        ) : null}
                    </motion.div>
                </div>
            ) : null}
        </AnimatePresence>
    );
}
