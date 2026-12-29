"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MapPin, MessageCircle, UtensilsCrossed } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { CAFE_INFO, getWhatsAppReservationUrl } from "@/data/info";

export function MobileBar() {
    const whatsappUrl = getWhatsAppReservationUrl();
    const shouldReduceMotion = useReducedMotion();

    return (
        <nav
            aria-label="Navigasi cepat ponsel"
            className="pb-safe pointer-events-none fixed inset-x-0 bottom-4 z-40 px-4 md:hidden"
        >
            <div className="pointer-events-auto mx-auto grid max-w-sm grid-cols-4 items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--sec-menu-bg)]/95 p-1.5 text-[var(--sec-menu-text)] backdrop-blur-md">
                <motion.a
                    href="#menu"
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                    className="flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-0.5 rounded-full text-[11px] font-semibold tracking-[0.04em] transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sec-menu-accent)]"
                >
                    <UtensilsCrossed
                        className="h-4 w-4 text-[var(--sec-menu-accent)]"
                        aria-hidden="true"
                    />
                    <span>Menu</span>
                </motion.a>

                <motion.a
                    href={CAFE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                    className="flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-0.5 rounded-full text-[11px] font-semibold tracking-[0.04em] transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sec-menu-accent)]"
                >
                    <MapPin
                        className="h-4 w-4 text-[var(--sec-menu-accent)]"
                        aria-hidden="true"
                    />
                    <span>Lokasi</span>
                </motion.a>

                <div className="flex items-center justify-center">
                    <ThemeToggle
                        compact
                        className="w-full border-transparent bg-transparent px-0 text-[var(--sec-menu-text)] backdrop-blur-none"
                    />
                </div>

                <motion.a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                    className="flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-0.5 rounded-full bg-[var(--sec-menu-accent)] text-[11px] font-semibold tracking-[0.04em] text-[var(--sec-menu-on-accent)] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sec-menu-accent)]"
                >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WA</span>
                </motion.a>
            </div>
        </nav>
    );
}
