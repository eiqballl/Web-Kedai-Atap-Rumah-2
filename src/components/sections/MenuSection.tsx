"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/data/menu";
import { MenuModal } from "@/components/ui/MenuModal";
import { OrbitalDishShowcase } from "@/components/ui/OrbitalDishShowcase";
import { INDICATOR_TRANSITION, THEME_TRANSITION } from "@/lib/motion";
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

function getShortNotes(item: MenuItem): string {
    if (item.notes && item.notes.length > 0) {
        return item.notes.slice(0, 3).join(" · ");
    }
    if (item.temperatureOptions && item.temperatureOptions.length > 0) {
        return `${item.category} · ${item.temperatureOptions.join(" / ")}`;
    }
    return item.category;
}

export function MenuSection() {
    const [activeCategory, setActiveCategory] = useState<FilterOption>("Semua");
    const [activeItemId, setActiveItemId] = useState<string>(MENU_ITEMS[0]?.id ?? "");
    const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
    const [isDesktop, setIsDesktop] = useState(true);
    const [isInteracting, setIsInteracting] = useState(false);
    const triggerRef = useRef<HTMLButtonElement | null>(null);
    const shouldReduceMotion = useReducedMotion();

    useEffect(() => {
        const media = window.matchMedia("(min-width: 1024px)");
        const update = () => setIsDesktop(media.matches);
        update();
        media.addEventListener("change", update);
        return () => media.removeEventListener("change", update);
    }, []);

    const filteredItems =
        activeCategory === "Semua"
            ? MENU_ITEMS
            : MENU_ITEMS.filter((item) => item.category === activeCategory);

    const resolvedActiveId = filteredItems.some((item) => item.id === activeItemId)
        ? activeItemId
        : (filteredItems[0]?.id ?? "");

    // Slow auto-advance when user is not interacting and modal is closed
    useEffect(() => {
        if (
            shouldReduceMotion ||
            isInteracting ||
            selectedItem !== null ||
            filteredItems.length <= 1
        ) {
            return;
        }

        const timer = window.setInterval(() => {
            setActiveItemId((prevId) => {
                const idx = filteredItems.findIndex((item) => item.id === prevId);
                const nextIdx = idx === -1 ? 0 : (idx + 1) % filteredItems.length;
                return filteredItems[nextIdx]?.id ?? prevId;
            });
        }, 3800);

        return () => window.clearInterval(timer);
    }, [filteredItems, isInteracting, selectedItem, shouldReduceMotion]);

    const handleCategoryChange = (category: FilterOption) => {
        setActiveCategory(category);
        const nextItems =
            category === "Semua"
                ? MENU_ITEMS
                : MENU_ITEMS.filter((item) => item.category === category);
        if (nextItems[0]) {
            setActiveItemId(nextItems[0].id);
        }
    };

    const handleSelectItem = (
        item: MenuItem,
        buttonElement: HTMLButtonElement
    ) => {
        triggerRef.current = buttonElement;
        setActiveItemId(item.id);
        setSelectedItem(item);
    };

    return (
        <LayoutGroup id="menu-shared-layout">
            <section
                id="menu"
                className="section-block relative z-0 min-h-[90svh] w-full overflow-x-clip bg-[var(--sec-menu-bg)] px-4 py-24 text-[var(--sec-menu-text)] md:px-10 md:py-32"
            >
                {/* Organic Curved Blob Accent */}
                <svg
                    aria-hidden="true"
                    viewBox="0 0 600 600"
                    fill="none"
                    className="pointer-events-none absolute -top-24 -right-24 z-0 h-[440px] w-[440px] text-[var(--sec-menu-accent)] opacity-[0.07] md:h-[620px] md:w-[620px]"
                >
                    <path
                        d="M447.5,317.5Q416,385,356,423Q296,461,218.5,451Q141,441,98,376.5Q55,312,67.5,233.5Q80,155,146,104.5Q212,54,295,62Q378,70,428.5,137Q479,204,447.5,317.5Z"
                        fill="currentColor"
                    />
                </svg>

                <div className="relative z-20 mx-auto flex max-w-7xl flex-col gap-12 lg:flex-row lg:items-start">
                    {/* Left Column: Heading, Filter Tabs, Mobile Showcase, and Thin Editorial Menu Rows */}
                    <div className="relative z-20 w-full lg:w-[50%] lg:pr-8">
                        <p className="type-eyebrow text-[var(--text-eyebrow)]">
                            Bar &amp; Dapur · Data Contoh
                        </p>
                        <h2 className="type-h2 mt-4">
                            Daftar menu.
                        </h2>

                        {/* Category Filter Tabs with flex-wrap, layoutId & 44px touch target */}
                        <div
                            role="tablist"
                            aria-label="Filter kategori menu"
                            className="relative z-20 mt-8 flex flex-wrap gap-2.5"
                        >
                            {FILTER_OPTIONS.map((category) => {
                                const isActive = activeCategory === category;
                                return (
                                    <motion.button
                                        key={category}
                                        type="button"
                                        role="tab"
                                        aria-selected={isActive}
                                        whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                                        onClick={() => handleCategoryChange(category)}
                                        className={`relative z-20 inline-flex min-h-[44px] shrink-0 items-center rounded-full px-4 py-2 text-[13px] font-medium uppercase tracking-[0.08em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sec-menu-accent)] md:px-5 md:py-2.5 md:text-[14px] ${
                                            isActive
                                                ? "text-[var(--sec-menu-on-accent)]"
                                                : "border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                                        }`}
                                    >
                                        {isActive ? (
                                            <motion.span
                                                layoutId="activeMenuCategory"
                                                transition={INDICATOR_TRANSITION}
                                                className="absolute inset-0 rounded-full bg-[var(--sec-menu-accent)]"
                                            />
                                        ) : null}
                                        <span className="relative z-10">{category}</span>
                                    </motion.button>
                                );
                            })}
                        </div>

                        {/* Mobile Horizontal Circular Showcase (< 1024px) */}
                        <div className="mt-6 lg:hidden">
                            <OrbitalDishShowcase
                                items={filteredItems}
                                activeItemId={resolvedActiveId}
                                modalItemId={selectedItem?.id ?? null}
                                enableSharedLayout={!isDesktop}
                                onHoverOrSelect={(item) => setActiveItemId(item.id)}
                                onInteractionChange={setIsInteracting}
                                onOpenDetail={handleSelectItem}
                                variant="mobile"
                            />
                        </div>

                        {/* Thin Editorial Menu Rows (1px hairline divider) */}
                        <motion.ul
                            layout
                            onMouseEnter={() => setIsInteracting(true)}
                            onMouseLeave={() => setIsInteracting(false)}
                            className="relative z-20 mt-6 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] lg:mt-8"
                        >
                            <AnimatePresence mode="popLayout">
                                {filteredItems.map((item) => {
                                    const isHighlighted = item.id === resolvedActiveId;
                                    return (
                                        <motion.li
                                            key={item.id}
                                            layout
                                            initial={
                                                shouldReduceMotion
                                                    ? false
                                                    : { opacity: 0, y: 8 }
                                            }
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={
                                                shouldReduceMotion
                                                    ? { opacity: 0 }
                                                    : { opacity: 0, y: -6 }
                                            }
                                            transition={THEME_TRANSITION}
                                            className="will-change-transform"
                                        >
                                            <motion.button
                                                type="button"
                                                whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                                                onMouseEnter={() => setActiveItemId(item.id)}
                                                onFocus={() => setActiveItemId(item.id)}
                                                onClick={(event) =>
                                                    handleSelectItem(item, event.currentTarget)
                                                }
                                                className={`group relative z-20 flex min-h-[56px] w-full items-baseline justify-between gap-4 py-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sec-menu-accent)] ${
                                                    isHighlighted
                                                        ? "translate-x-1.5 pl-3 opacity-100 motion-reduce:translate-x-0"
                                                        : "opacity-80 hover:translate-x-1 hover:opacity-100 motion-reduce:hover:translate-x-0"
                                                }`}
                                            >
                                                {isHighlighted ? (
                                                    <span
                                                        aria-hidden="true"
                                                        className="absolute top-4 bottom-4 left-0 w-0.5 rounded-full bg-[var(--sec-menu-accent)]"
                                                    />
                                                ) : null}

                                                <div className="min-w-0 flex-1">
                                                    <span
                                                        className={`block font-sans text-xl leading-snug font-semibold tracking-tight transition-colors duration-150 md:text-[22px] ${
                                                            isHighlighted
                                                                ? "text-[var(--sec-menu-accent)]"
                                                                : ""
                                                        }`}
                                                    >
                                                        {item.name}
                                                    </span>
                                                    <span className="mt-1 block text-[13px] tracking-wide text-[var(--text-secondary)] opacity-85 md:text-[14px]">
                                                        {getShortNotes(item)}
                                                    </span>
                                                </div>

                                                <span className="inline-flex shrink-0 items-center gap-2 text-base font-semibold tabular-nums text-[var(--sec-menu-accent)] md:text-[18px]">
                                                    <span>{formatRupiah(item.price)}</span>
                                                    <ArrowRight
                                                        aria-hidden="true"
                                                        className={`h-3.5 w-3.5 transition-all duration-150 ${
                                                            isHighlighted
                                                                ? "translate-x-0 opacity-100"
                                                                : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-70"
                                                        } motion-reduce:transform-none`}
                                                    />
                                                </span>
                                            </motion.button>
                                        </motion.li>
                                    );
                                })}
                            </AnimatePresence>
                        </motion.ul>
                    </div>

                    {/* Desktop Sticky Right Column: Orbital Circular Dish Showcase */}
                    <div className="hidden lg:sticky lg:top-24 lg:flex lg:w-[50%] lg:self-start">
                        <OrbitalDishShowcase
                            items={filteredItems}
                            activeItemId={resolvedActiveId}
                            modalItemId={selectedItem?.id ?? null}
                            enableSharedLayout={isDesktop}
                            onHoverOrSelect={(item) => setActiveItemId(item.id)}
                            onInteractionChange={setIsInteracting}
                            onOpenDetail={handleSelectItem}
                            variant="desktop"
                        />
                    </div>
                </div>

                <MenuModal
                    item={selectedItem}
                    onClose={() => setSelectedItem(null)}
                    returnFocusRef={triggerRef}
                />
            </section>
        </LayoutGroup>
    );
}
