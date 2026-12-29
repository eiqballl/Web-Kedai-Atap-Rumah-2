"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { ThemeCrossfadeImage } from "@/components/ui/ThemeCrossfadeImage";
import { CAFE_INFO, getWhatsAppReservationUrl } from "@/data/info";

function formatPhoneDisplay(raw: string): string {
    if (raw.startsWith("62") && raw.length >= 11) {
        return `+${raw.slice(0, 2)} ${raw.slice(2, 5)}-${raw.slice(5, 9)}-${raw.slice(9)}`;
    }
    return raw;
}

export function Footer() {
    const whatsappUrl = getWhatsAppReservationUrl();
    const shouldReduceMotion = useReducedMotion();
    const weekdayHours = CAFE_INFO.schedule[0];

    return (
        <>
            <footer className="relative z-20">
                {/* Layer 1: Full-Bleed Reservation Banner */}
                <div className="relative flex min-h-[300px] w-full items-center justify-center overflow-hidden px-6 py-16 text-center text-white md:min-h-[340px]">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-0"
                    >
                        <ThemeCrossfadeImage
                            daySrc={CAFE_INFO.ambiencePhoto.daySrc}
                            nightSrc={CAFE_INFO.ambiencePhoto.nightSrc}
                            alt={CAFE_INFO.ambiencePhoto.alt}
                            sizes="100vw"
                            className="h-full w-full"
                        />
                        <div className="absolute inset-0 bg-black/60" />
                    </div>

                    <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
                        <h2 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.08] font-semibold tracking-tight text-white">
                            {CAFE_INFO.name}
                        </h2>
                        <p className="mt-3 max-w-xl text-[15px] leading-[1.65] text-white/85 md:text-base">
                            Dari seduhan kopi harian hingga suasana malam yang hangat di
                            Samarinda.
                        </p>

                        <motion.a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                            className="mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/80 px-7 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white hover:text-[#1A120E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                            <span>Reservasi Sekarang</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </motion.a>
                    </div>
                </div>

                {/* Layer 2: Solid Dark Multi-Column Footer */}
                <div className="bg-[var(--sec-footer-bg)] px-6 pt-16 pb-28 text-white md:px-12 md:pb-10">
                    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
                        {/* Brand Column */}
                        <div className="lg:col-span-4">
                            <p className="font-display text-xl font-semibold tracking-tight text-white">
                                {CAFE_INFO.name}
                            </p>
                            <p className="mt-3 max-w-[36ch] text-[14px] leading-[1.65] text-white/70 md:text-[15px]">
                                Ruang seduh di {CAFE_INFO.city} dengan dua suasana:
                                terang di siang hari dan hangat saat malam tiba.
                            </p>
                            <p className="mt-3 text-[13px] text-white/55">
                                Portofolio konsep redesign, bukan situs resmi.
                            </p>
                        </div>

                        {/* Column 1: Tautan & Akses Cepat */}
                        <div className="lg:col-span-2">
                            <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-white/55">
                                Tautan
                            </p>
                            <div className="mt-4 flex items-center gap-3">
                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="WhatsApp Kedai Atap Rumah 2"
                                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-opacity duration-150 hover:opacity-100 hover:border-white/40 hover:text-white"
                                >
                                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                                </a>
                                <a
                                    href={CAFE_INFO.mapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Google Maps Kedai Atap Rumah 2"
                                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-opacity duration-150 hover:opacity-100 hover:border-white/40 hover:text-white"
                                >
                                    <MapPin className="h-4 w-4" aria-hidden="true" />
                                </a>
                            </div>
                            <ul className="mt-4 space-y-2 text-[14px] text-white/75">
                                <li>
                                    <a href="#suasana" className="hover:text-white">
                                        Suasana
                                    </a>
                                </li>
                                <li>
                                    <a href="#menu" className="hover:text-white">
                                        Menu
                                    </a>
                                </li>
                                <li>
                                    <a href="#galeri" className="hover:text-white">
                                        Galeri
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Column 2: Hubungi Kami */}
                        <div className="lg:col-span-2">
                            <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-white/55">
                                Hubungi Kami
                            </p>
                            <div className="mt-4 space-y-2.5 text-[14px] text-white/80 md:text-[15px]">
                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 tabular-nums transition-colors duration-150 hover:text-white"
                                >
                                    <Phone className="h-3.5 w-3.5 shrink-0 text-white/60" aria-hidden="true" />
                                    <span>{formatPhoneDisplay(CAFE_INFO.whatsappNumber)}</span>
                                </a>
                                <p className="text-[13px] text-white/55">
                                    Nomor contoh (WhatsApp)
                                </p>
                            </div>
                        </div>

                        {/* Column 3: Jam Operasional */}
                        <div className="lg:col-span-2">
                            <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-white/55">
                                Jam Operasional
                            </p>
                            <div className="mt-4 space-y-1.5 text-[14px] text-white/80 md:text-[15px]">
                                <p className="font-medium text-white">Senin – Minggu</p>
                                <p className="tabular-nums text-white/75">
                                    {weekdayHours?.open} – {weekdayHours?.close} WITA
                                </p>
                            </div>
                        </div>

                        {/* Column 4: Alamat */}
                        <div className="lg:col-span-2">
                            <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-white/55">
                                Alamat
                            </p>
                            <p className="mt-4 text-[14px] leading-[1.6] text-white/80 md:text-[15px]">
                                {CAFE_INFO.address}
                            </p>
                            <p className="mt-1 text-[13px] text-white/60">
                                {CAFE_INFO.city}
                            </p>
                        </div>
                    </div>

                    {/* Centered Copyright Row */}
                    <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-center text-sm text-white/60">
                        Copyright &copy; 2026 {CAFE_INFO.name}. All rights reserved.
                    </div>
                </div>
            </footer>

            {/* Desktop Floating WhatsApp Button */}
            <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Reservasi via WhatsApp"
                whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                className="fixed right-6 bottom-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] md:flex"
            >
                <MessageCircle className="h-6 w-6" aria-hidden="true" />
            </motion.a>
        </>
    );
}
