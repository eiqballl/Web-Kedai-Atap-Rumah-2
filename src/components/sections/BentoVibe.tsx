"use client";

import { motion } from "framer-motion";
import { Clock, Coffee, MapPin, Sparkles, Wifi } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { ThemeCrossfadeImage } from "@/components/ui/ThemeCrossfadeImage";
import { EDITORIAL_TRANSITION } from "@/lib/motion";

export function BentoVibe() {
    const { isNight } = useTheme();

    return (
        <section
            id="suasana"
            className="relative z-20 mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32"
        >
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={EDITORIAL_TRANSITION}
                className="max-w-2xl"
            >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-secondary)]">
                    Dua Wajah Satu Atap
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] md:text-5xl">
                    Ritme siang yang jernih,{" "}
                    <span className="italic font-normal">malam yang hangat.</span>
                </h2>
            </motion.div>

            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-6">
                {/* Large Feature Image Card */}
                <motion.article
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={EDITORIAL_TRANSITION}
                    className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] md:col-span-4 md:row-span-2 min-h-[340px] md:min-h-[440px]"
                >
                    <ThemeCrossfadeImage
                        daySrc="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1400&q=80"
                        nightSrc="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1400&q=80"
                        alt="Sudut slow bar dan ruang duduk Kedai Atap Rumah 2"
                        sizes="(max-width: 768px) 100vw, 66vw"
                        className="h-full w-full"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                            <Sparkles className="h-3.5 w-3.5 text-[#E09F5A]" aria-hidden="true" />
                            {isNight ? "Atmosfer Malam" : "Atmosfer Siang"}
                        </span>
                        <h3 className="mt-3 font-display text-2xl font-semibold text-white md:text-3xl">
                            {isNight
                                ? "Temaram Lampu & Percakapan Panjang"
                                : "Cahaya Alami & Meja Kerja Lapang"}
                        </h3>
                        <p className="mt-2 max-w-md text-sm text-white/85">
                            {isNight
                                ? "Nikmati angin sore hingga malam di lantai atas dengan alunan musik akustik dan menu hangat."
                                : "Jendela lebar dan tata ruang minimalis menjaga fokus Anda tetap nyaman dari pagi hingga sore."}
                        </p>
                    </div>
                </motion.article>

                {/* Operating Hours Card */}
                <motion.article
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={EDITORIAL_TRANSITION}
                    className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 md:col-span-2"
                >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg-elevated)] text-[var(--accent-primary)]">
                        <Clock className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="mt-6">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                            Jam Operasional
                        </p>
                        <p className="mt-2 font-display text-2xl font-semibold tabular-nums text-[var(--text-primary)]">
                            08.00 – 23.00 WITA
                        </p>
                        <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                            Buka setiap hari. Last order dapur pukul 22.15 WITA.
                        </p>
                    </div>
                </motion.article>

                {/* Samarinda Location Card */}
                <motion.article
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={EDITORIAL_TRANSITION}
                    className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 md:col-span-2"
                >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--bg-elevated)] text-[var(--accent-secondary)]">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="mt-6">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                            Lokasi Samarinda
                        </p>
                        <p className="mt-2 font-display text-xl font-semibold text-[var(--text-primary)]">
                            Jl. Kedondong Dalam No. 18
                        </p>
                        <p className="mt-1 text-sm text-[var(--text-secondary)]">
                            Kec. Samarinda Ulu, Kalimantan Timur
                        </p>
                    </div>
                </motion.article>

                {/* Highlight 1 */}
                <motion.article
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={EDITORIAL_TRANSITION}
                    className="flex items-start gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 md:col-span-3"
                >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--bg-elevated)] text-[var(--accent-primary)]">
                        <Wifi className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                        <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                            Nyaman untuk Kerja &amp; Komunitas
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                            Koneksi Wi-Fi simetris, colokan di setiap sudut meja, serta area semi-outdoor bebas asap rokok.
                        </p>
                    </div>
                </motion.article>

                {/* Highlight 2 */}
                <motion.article
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={EDITORIAL_TRANSITION}
                    className="flex items-start gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 md:col-span-3"
                >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--bg-elevated)] text-[var(--accent-secondary)]">
                        <Coffee className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                        <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                            Kurasi Biji Nusantara &amp; Aren Lokal
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                            Menggunakan gula aren asli Kalimantan dan biji kopi sangrai segar yang diganti berkala setiap bulan.
                        </p>
                    </div>
                </motion.article>
            </div>
        </section>
    );
}
