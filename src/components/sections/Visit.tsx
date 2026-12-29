"use client";

import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { CAFE_INFO, getWhatsAppReservationUrl } from "@/data/info";
import { getOpeningStatusWita } from "@/lib/time";

export function Visit() {
    const whatsappUrl = getWhatsAppReservationUrl();
    const shouldReduceMotion = useReducedMotion();
    const status = useMemo(() => getOpeningStatusWita(CAFE_INFO.schedule), []);
    const weekdayHours = CAFE_INFO.schedule[0];

    return (
        <section
            id="kunjungi"
            className="section-block relative z-0 flex min-h-[85svh] w-full scroll-mt-16 flex-col justify-between bg-[var(--sec-visit-bg)] px-4 py-24 text-[var(--sec-visit-text)] md:px-10 md:py-32"
        >
            <div className="relative z-20 mx-auto w-full max-w-7xl">
                {/* Operating Hours Badge */}
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)] tabular-nums md:text-[12px]">
                    <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full"
                        style={{
                            backgroundColor: status.isOpen
                                ? "var(--status-open)"
                                : "var(--status-closed)",
                        }}
                    />
                    <span suppressHydrationWarning>{status.label}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                        Setiap Hari {weekdayHours?.open}–{weekdayHours?.close} WITA
                    </span>
                </div>

                {/* Short Closing Headline */}
                <h2 className="mt-6 font-display text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[1.05] font-semibold tracking-[-0.025em] md:text-[clamp(3rem,8vw,6.5rem)] md:leading-[0.94]">
                    Mampir hari ini.
                </h2>
            </div>

            <div className="relative z-20 mx-auto mt-16 flex w-full max-w-7xl flex-col justify-between gap-8 border-t border-[var(--border-hairline)] pt-8 md:flex-row md:items-end">
                <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-eyebrow)] md:text-[12px]">
                        {CAFE_INFO.city}
                    </p>
                    <p className="mt-2 max-w-[46ch] text-[15px] leading-[1.6] md:text-[16px]">
                        {CAFE_INFO.address}
                    </p>
                </div>

                <div className="flex flex-wrap gap-4">
                    <motion.a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                        className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--sec-visit-accent)] px-6 py-3 text-sm font-semibold text-[var(--sec-visit-on-accent)] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                    >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Reservasi WhatsApp</span>
                        <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                            aria-hidden="true"
                        />
                    </motion.a>

                    <motion.a
                        href={CAFE_INFO.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                        className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-hairline)] px-6 py-3 text-sm font-semibold transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                    >
                        <MapPin className="h-4 w-4" aria-hidden="true" />
                        <span>Google Maps</span>
                        <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                            aria-hidden="true"
                        />
                    </motion.a>
                </div>
            </div>
        </section>
    );
}
