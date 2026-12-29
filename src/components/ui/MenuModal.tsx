"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { EDITORIAL_TRANSITION } from "@/lib/motion";
import type { MenuItem } from "@/types";

interface MenuModalProps {
    item: MenuItem | null;
    onClose: () => void;
}

function formatRupiah(amount: number): string {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
}

export function MenuModal({ item, onClose }: MenuModalProps) {
    useEffect(() => {
        if (!item) {
            return;
        }
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose();
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [item, onClose]);

    return (
        <AnimatePresence>
            {item ? (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="menu-modal-title"
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6"
                >
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={EDITORIAL_TRANSITION}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/55 backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.94, y: 16 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: 12 }}
                        transition={EDITORIAL_TRANSITION}
                        className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl will-change-transform"
                    >
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Tutup detail menu"
                            className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 text-[var(--text-primary)] backdrop-blur-md transition-colors hover:bg-[var(--bg-elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
                        >
                            <X className="h-4 w-4" aria-hidden="true" />
                        </button>

                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-elevated)]">
                            <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                sizes="(max-width: 768px) 100vw, 512px"
                                className="object-cover"
                            />
                            {item.badge ? (
                                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-surface)]/90 px-3 py-1 text-xs font-medium text-[var(--text-primary)] backdrop-blur-md">
                                    <Sparkles className="h-3 w-3 text-[var(--accent-secondary)]" aria-hidden="true" />
                                    {item.badge}
                                </span>
                            ) : null}
                        </div>

                        <div className="p-6 md:p-7">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <p className="text-xs font-medium uppercase tracking-widest text-[var(--accent-secondary)]">
                                        {item.category}
                                    </p>
                                    <h3
                                        id="menu-modal-title"
                                        className="mt-1 font-display text-2xl font-semibold text-[var(--text-primary)]"
                                    >
                                        {item.name}
                                    </h3>
                                </div>
                                <span className="shrink-0 font-semibold tabular-nums text-lg text-[var(--accent-primary)]">
                                    {formatRupiah(item.price)}
                                </span>
                            </div>

                            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                                {item.description}
                            </p>

                            {item.notes && item.notes.length > 0 ? (
                                <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                                    <p className="text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">
                                        Tasting & Karakter
                                    </p>
                                    <div className="mt-2.5 flex flex-wrap gap-2">
                                        {item.notes.map((note) => (
                                            <span
                                                key={note}
                                                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                                            >
                                                {note}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ) : null}
                        </div>
                    </motion.div>
                </div>
            ) : null}
        </AnimatePresence>
    );
}
