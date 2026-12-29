"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/data/menu";
import { CupDock } from "@/components/ui/CupDock";
import { MenuModal } from "@/components/ui/MenuModal";
import { INDICATOR_TRANSITION } from "@/lib/motion";
import type { MenuCategory, MenuItem } from "@/types";

function formatRupiah(amount: number): string {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
}

function toCategorySlug(category: MenuCategory): string {
    return `menu-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

export function MenuSection() {
    const [activeCategory, setActiveCategory] = useState<MenuCategory>("Coffee");
    const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
    const triggerRef = useRef<HTMLButtonElement | null>(null);

    useEffect(() => {
        const sections = MENU_CATEGORIES.map((cat) =>
            document.getElementById(toCategorySlug(cat))
        ).filter((el): el is HTMLElement => el !== null);

        if (sections.length === 0) {
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        const matched = MENU_CATEGORIES.find(
                            (cat) => toCategorySlug(cat) === entry.target.id
                        );
                        if (matched) {
                            setActiveCategory(matched);
                        }
                    }
                }
            },
            {
                rootMargin: "-25% 0px -60% 0px",
                threshold: 0,
            }
        );

        for (const section of sections) {
            observer.observe(section);
        }

        return () => observer.disconnect();
    }, []);

    const handleCategoryClick = (category: MenuCategory) => {
        setActiveCategory(category);
        const target = document.getElementById(toCategorySlug(category));
        if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    const handleSelectItem = (
        item: MenuItem,
        buttonElement: HTMLButtonElement
    ) => {
        triggerRef.current = buttonElement;
        setSelectedItem(item);
    };

    return (
        <section
            id="menu"
            className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 md:px-10 md:py-24"
        >
            <div className="flex items-center justify-between gap-4 sm:gap-6">
                <div className="min-w-0 flex-1 max-w-2xl">
                    <h2 className="font-display text-[30px] leading-[1.15] text-[var(--text-primary)] md:text-[44px]">
                        Daftar menu
                    </h2>
                    <p className="mt-3 max-w-[65ch] text-sm leading-[1.5] text-[var(--text-secondary)]">
                        Pilih kategori untuk melompat cepat, atau ketuk nama menu untuk
                        melihat pilihan panas/dingin dan info alergen. (Data contoh —
                        menunggu konfirmasi pemilik)
                    </p>
                </div>

                <CupDock tilt={0.62} className="w-32 md:w-56" />
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-[200px_1fr_200px] md:gap-10 lg:grid-cols-[220px_1fr_224px]">
                {/* Sticky Category Navigation */}
                <aside className="sticky top-[69px] z-20 -mx-5 border-y border-[var(--border-subtle)] bg-[var(--bg-base)] px-5 py-2.5 md:top-24 md:mx-0 md:self-start md:border-y-0 md:bg-transparent md:p-0">
                    <div
                        role="tablist"
                        aria-label="Kategori menu"
                        className="flex gap-2 overflow-x-auto md:flex-col md:overflow-visible"
                    >
                        {MENU_CATEGORIES.map((category) => {
                            const isActive = activeCategory === category;
                            return (
                                <button
                                    key={category}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => handleCategoryClick(category)}
                                    className={`relative inline-flex min-h-[44px] shrink-0 items-center rounded-full px-4 py-2 text-left text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] md:w-full ${
                                        isActive
                                            ? "text-[var(--on-accent)]"
                                            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                                    }`}
                                >
                                    {isActive ? (
                                        <motion.span
                                            layoutId="activeMenuCategory"
                                            transition={INDICATOR_TRANSITION}
                                            className="absolute inset-0 rounded-full bg-[var(--accent)]"
                                        />
                                    ) : null}
                                    <span className="relative z-10">{category}</span>
                                </button>
                            );
                        })}
                    </div>
                </aside>

                {/* Full Menu List (All 12 items always visible) */}
                <div className="space-y-12">
                    {MENU_CATEGORIES.map((category) => {
                        const items = MENU_ITEMS.filter(
                            (item) => item.category === category
                        );
                        return (
                            <div
                                key={category}
                                id={toCategorySlug(category)}
                                className="scroll-mt-36 md:scroll-mt-24"
                            >
                                <h3 className="border-b border-[var(--border-control)] pb-2.5 font-display text-2xl text-[var(--text-primary)]">
                                    {category}
                                </h3>

                                <ul className="divide-y divide-[var(--border-subtle)]">
                                    {items.map((item) => (
                                        <li key={item.id}>
                                            <button
                                                type="button"
                                                onClick={(event) =>
                                                    handleSelectItem(
                                                        item,
                                                        event.currentTarget
                                                    )
                                                }
                                                className="group flex min-h-[44px] w-full items-start gap-4 py-4 text-left transition-colors duration-150 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                                            >
                                                {item.image ? (
                                                    <div className="relative mt-0.5 h-16 w-16 shrink-0 overflow-hidden rounded-[4px] bg-[var(--border-subtle)]">
                                                        <Image
                                                            src={item.image}
                                                            alt={item.name}
                                                            fill
                                                            sizes="64px"
                                                            className="object-cover transition-transform duration-150 group-hover:scale-105 group-focus-visible:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100"
                                                        />
                                                    </div>
                                                ) : null}

                                                <div className="min-w-0 flex-1">
                                                    <div className="flex items-baseline justify-between gap-4">
                                                        <span className="text-[18px] leading-[1.35] font-semibold text-[var(--text-primary)] transition-colors duration-150 group-hover:text-[var(--accent)] md:text-[20px]">
                                                            {item.name}
                                                        </span>
                                                        <span className="shrink-0 text-[16px] font-semibold tabular-nums text-[var(--text-primary)] md:text-[18px]">
                                                            {formatRupiah(item.price)}
                                                        </span>
                                                    </div>
                                                    <p className="mt-1.5 max-w-[65ch] text-sm leading-[1.5] text-[var(--text-secondary)]">
                                                        {item.description}
                                                    </p>
                                                </div>
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </div>

                {/* Empty right-side lane reserved for the 3D cup path on desktop */}
                <div
                    aria-hidden="true"
                    className="hidden md:flex md:flex-col md:justify-end"
                >
                    <CupDock tilt={0.62} className="w-48 lg:w-56" />
                </div>
            </div>

            <MenuModal
                item={selectedItem}
                onClose={() => setSelectedItem(null)}
                returnFocusRef={triggerRef}
            />
        </section>
    );
}
