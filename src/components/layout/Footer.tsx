import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";

const GOOGLE_MAPS_URL =
    "https://maps.google.com/?q=Samarinda+Ulu+Kalimantan+Timur";
const WHATSAPP_URL =
    "https://wa.me/6281200000000?text=Halo%20Kedai%20Atap%20Rumah%202%2C%20saya%20ingin%20reservasi%20meja.";

export function Footer() {
    return (
        <footer
            id="lokasi"
            className="relative z-20 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]"
        >
            <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-24">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-end">
                    <div className="md:col-span-7">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-secondary)]">
                            Kunjungi Kami
                        </p>
                        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] md:text-5xl">
                            Simpan meja untuk{" "}
                            <span className="italic font-normal">kopi sore ini.</span>
                        </h2>
                        <p className="mt-4 max-w-lg text-sm leading-relaxed text-[var(--text-secondary)] md:text-base">
                            Jl. Kedondong Dalam No. 18, Samarinda Ulu, Kalimantan Timur.
                            Buka setiap hari pukul 08.00 – 23.00 WITA.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2.5 rounded-full bg-[var(--accent-primary)] px-6 py-3.5 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
                        >
                            <MessageCircle className="h-4 w-4" aria-hidden="true" />
                            <span>Reservasi WhatsApp</span>
                        </a>

                        <a
                            href={GOOGLE_MAPS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-base)] px-6 py-3.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-elevated)]"
                        >
                            <MapPin className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                            <span>Google Maps</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                    </div>
                </div>

                <div className="mt-16 flex flex-col justify-between gap-4 border-t border-[var(--border-subtle)] pt-8 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center">
                    <p>
                        &copy; 2026 Kedai Atap Rumah 2. Samarinda, Kalimantan Timur.
                    </p>
                    <p>Interactive Brand Showcase &amp; Digital Menu Concept</p>
                </div>
            </div>
        </footer>
    );
}
