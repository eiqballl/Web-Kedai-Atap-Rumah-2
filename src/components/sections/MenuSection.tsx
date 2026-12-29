"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/data/menu";
import { MenuModal } from "@/components/ui/MenuModal";
import { TiltCard } from "@/components/ui/TiltCard";
import { EDITORIAL_TRANSITION, LAYOUT_SPRING } from "@/lib/motion";
import type { MenuCategory, MenuItem } from "@/types";

type FilterOption = "Semua" | MenuCategory;

const FILTER_OPTIONS: readonly FilterOption[] = [
    "Semua",
    ...MENU_CATEGORIES,
] as const;

function formatRupiah(amount: number): string {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
}

export function MenuSection() {
    const [activeCategory, setActiveCategory] = useState<FilterOption>("Semua");
    const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

    const filteredItems =
        activeCategory === "Semua"
            ? MENU_ITEMS
            : MENU_ITEMS.filter((item) => item.category === activeCategory);

    return (
        <section
            id="menu"
            className="relative z-20 mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32"
        >
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={EDITORIAL_TRANSITION}
                    className="max-w-xl"
                >
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-secondary)]">
                        Menu Pilihan
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] md:text-5xl">
                        Racikan harian dari{" "}
                        <span className="italic font-normal">bar &amp; dapur.</span>
                    </h2>
                </motion.div>

                {/* Category Filter Pills with layoutId */}
                <div
                    role="tablist"
                    aria-label="Filter kategori menu"
                    className="flex flex-wrap gap-2"
                >
                    {FILTER_OPTIONS.map((category) => {
                        const isActive = activeCategory === category;
                        return (
                            <button
                                key={category}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => setActiveCategory(category)}
                                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-300 md:text-sm ${
                                    isActive
                                        ? "text-white"
                                        : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                                }`}
                            >
                                {isActive ? (
                                    <motion.span
                                        layoutId="activeMenuTab"
                                        transition={LAYOUT_SPRING}
                                        className="absolute inset-0 rounded-full bg-[var(--accent-primary)]"
                                    />
                                ) : null}
                                <span className="relative z-10">{category}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Menu Grid */}
            <motion.div
                layout
                className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
                <AnimatePresence mode="popLayout">
                    {filteredItems.map((item) => (
                        <motion.div
                            key={item.id}
                            layout
                            initial={{ opacity: 0, scale: 0.96, y: 12 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96, y: 12 }}
                            transition={EDITORIAL_TRANSITION}
                            className="will-change-transform"
                        >
                            <TiltCard maxTilt={6} className="h-full">
                                <button
                                    type="button"
                                    onClick={() => setSelectedItem(item)}
                                    className="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-left transition-colors duration-300 hover:bg-[var(--bg-elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
                                >
                                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-elevated)]">
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                        {item.badge ? (
                                            <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[var(--bg-surface)]/90 px-3 py-1 text-[11px] font-medium text-[var(--text-primary)] backdrop-blur-md">
                                                <Sparkles
                                                    className="h-3 w-3 text-[var(--accent-secondary)]"
                                                    aria-hidden="true"
                                                />
                                                {item.badge}
                                            </span>
                                        ) : null}
                                    </div>

                                    <div className="flex flex-1 flex-col justify-between p-5">
                                        <div>
                                            <div className="flex items-start justify-between gap-3">
                                                <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                                                    {item.name}
                                                </h3>
                                                <span className="shrink-0 font-semibold tabular-nums text-sm text-[var(--accent-primary)]">
                                                    {formatRupiah(item.price)}
                                                </span>
                                            </div>
                                            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                                                {item.description}
                                            </p>
                                        </div>

                                        <p className="mt-4 text-xs font-medium text-[var(--accent-secondary)]">
                                            Lihat detail &rarr;
                                        </p>
                                    </div>
                                </button>
                            </TiltCard>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            <MenuModal
                item={selectedItem}
                onClose={() => setSelectedItem(null)}
            />
        </section>
    );
}
