"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import {
    ArrowUpRight,
    Check,
    Copy,
    MapPin,
    MessageCircle,
} from "lucide-react";
import { CAFE_INFO, getWhatsAppReservationUrl } from "@/data/info";
import { getOpeningStatusWita } from "@/lib/time";

const LocationMap = dynamic(
    () => import("@/components/ui/LocationMap").then((mod) => mod.LocationMap),
    {
        ssr: false,
        loading: () => (
            <div
                aria-hidden="true"
                className="h-full w-full animate-pulse bg-white/10"
            />
        ),
    }
);

export function Visit() {
    const whatsappUrl = getWhatsAppReservationUrl();
    const shouldReduceMotion = useReducedMotion();
    const status = useMemo(() => getOpeningStatusWita(CAFE_INFO.schedule), []);
    const weekdayHours = CAFE_INFO.schedule[0];
    const [copied, setCopied] = useState(false);

    const handleCopyAddress = async () => {
        try {
            await navigator.clipboard.writeText(CAFE_INFO.address);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
        } catch {
            // Ignore clipboard errors in restricted contexts.
        }
    };

    return (
        <section
            id="kunjungi"
            className="section-block relative z-0 flex min-h-[85svh] w-full flex-col justify-between overflow-x-clip bg-[var(--sec-visit-bg)] px-4 py-24 text-[var(--sec-visit-text)] md:px-10 md:py-32"
        >
            {/* Top 2-Column Balanced Grid */}
            <div className="relative z-20 mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
                {/* Left Column (7 cols): Live Status + Headline */}
                <div className="lg:col-span-7">
                    <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[var(--text-secondary)] tabular-nums md:text-[14px]">
                        <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-full"
                            style={{
                                backgroundColor: status.isOpen
                                    ? "var(--status-open)"
                                    : "var(--status-closed)",
                            }}
                        />
                        <span suppressHydrationWarning>{status.label} · WITA</span>
                    </div>

                    <h2 className="type-h2 mt-6">Mampir hari ini.</h2>
                </div>

                {/* Right Column (5 cols): Location Card with Leaflet Map */}
                <div className="relative lg:col-span-5">
                    <div className="relative rounded-2xl border border-white/[0.14] bg-white/[0.06] p-2.5">
                        <div className="relative isolate z-0 aspect-[4/3] w-full overflow-hidden rounded-xl">
                            <LocationMap />

                            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[440] h-28 bg-gradient-to-t from-black/85 via-black/45 to-transparent" />

                            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[450] flex items-end justify-between gap-3 p-4">
                                <div>
                                    <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-white/80">
                                        Lokasi
                                    </p>
                                    <p className="font-display text-lg font-semibold text-white">
                                        Samarinda Ulu
                                    </p>
                                </div>

                                <motion.button
                                    type="button"
                                    whileTap={
                                        shouldReduceMotion
                                            ? undefined
                                            : { scale: 0.96 }
                                    }
                                    onClick={handleCopyAddress}
                                    className="pointer-events-auto inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/25 bg-black/50 px-4 py-2 text-[13px] font-medium text-white transition-opacity duration-150 hover:bg-black/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                >
                                    {copied ? (
                                        <>
                                            <Check
                                                className="h-3.5 w-3.5 text-[var(--status-open)]"
                                                aria-hidden="true"
                                            />
                                            <span>Tersalin!</span>
                                        </>
                                    ) : (
                                        <>
                                            <Copy
                                                className="h-3.5 w-3.5"
                                                aria-hidden="true"
                                            />
                                            <span>Salin Alamat</span>
                                        </>
                                    )}
                                </motion.button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom 3-Column Hairline Editorial Grid */}
            <div className="relative z-20 mx-auto mt-16 grid w-full max-w-7xl grid-cols-1 items-start divide-y divide-white/[0.14] border-y border-white/[0.14] md:grid-cols-12 md:divide-x md:divide-y-0">
                <div className="py-6 md:col-span-5 md:pr-8">
                    <p className="type-eyebrow text-[var(--text-eyebrow)]">
                        Alamat · {CAFE_INFO.city}
                    </p>
                    <p className="mt-2.5 max-w-[42ch] text-base leading-[1.65] md:text-[17px]">
                        {CAFE_INFO.address}
                    </p>
                </div>

                <div className="py-6 md:col-span-3 md:px-8">
                    <p className="type-eyebrow text-[var(--text-eyebrow)]">
                        Jam Buka (WITA)
                    </p>
                    <p className="mt-2.5 text-base font-semibold tabular-nums md:text-[18px]">
                        {weekdayHours?.open} – {weekdayHours?.close}
                    </p>
                    <p className="mt-1 text-[13px] text-[var(--text-secondary)] md:text-[14px]">
                        Senin sampai Minggu
                    </p>
                </div>

                <div className="flex flex-col gap-3 py-6 md:col-span-4 md:pl-8">
                    <motion.a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                        className="group inline-flex min-h-[44px] w-full items-center justify-between rounded-full bg-[var(--sec-visit-accent)] px-6 py-3 text-[14px] font-semibold text-[var(--sec-visit-on-accent)] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                    >
                        <span className="inline-flex items-center gap-2">
                            <MessageCircle className="h-4 w-4" aria-hidden="true" />
                            <span>Reservasi WhatsApp</span>
                        </span>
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
                        className="group inline-flex min-h-[44px] w-full items-center justify-between rounded-full border border-white/25 bg-white/[0.06] px-6 py-3 text-[14px] font-semibold text-[var(--sec-visit-text)] transition-colors duration-150 hover:bg-white/[0.12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                    >
                        <span className="inline-flex items-center gap-2">
                            <MapPin className="h-4 w-4" aria-hidden="true" />
                            <span>Google Maps</span>
                        </span>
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
