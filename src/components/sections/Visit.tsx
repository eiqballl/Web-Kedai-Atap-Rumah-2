import { MapPin, MessageCircle } from "lucide-react";
import { CupDock } from "@/components/ui/CupDock";
import { CAFE_INFO, getWhatsAppReservationUrl } from "@/data/info";

export function Visit() {
    const whatsappUrl = getWhatsAppReservationUrl();

    return (
        <section
            id="kunjungi"
            className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 md:px-10 md:py-24"
        >
            <div className="grid grid-cols-1 gap-10 border-t border-[var(--border-subtle)] pt-12 md:grid-cols-12 md:gap-12">
                <div className="md:col-span-6">
                    <div className="flex items-center justify-between gap-4">
                        <h2 className="min-w-0 flex-1 font-display text-[30px] leading-[1.15] text-[var(--text-primary)] md:text-[44px]">
                            Kunjungi kami
                        </h2>
                        <CupDock className="w-40 rounded-full bg-base md:w-64" />
                    </div>
                    <p className="mt-4 max-w-[65ch] text-base leading-[1.6] text-[var(--text-secondary)]">
                        {CAFE_INFO.address}
                    </p>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                        {CAFE_INFO.city}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-3">
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-[var(--on-accent)] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                        >
                            <MessageCircle className="h-4 w-4" aria-hidden="true" />
                            <span>Reservasi via WhatsApp</span>
                        </a>

                        <a
                            href={CAFE_INFO.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-control)] bg-[var(--bg-surface)] px-6 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                        >
                            <MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                            <span>Petunjuk arah</span>
                        </a>
                    </div>

                    {CAFE_INFO.isExampleData ? (
                        <p className="mt-4 text-xs text-[var(--text-secondary)]">
                            Alamat, jam buka, dan nomor WhatsApp masih berupa data contoh.
                        </p>
                    ) : null}
                </div>

                <div className="md:col-span-6">
                    <h3 className="font-display text-2xl text-[var(--text-primary)]">
                        Jam buka (WITA)
                    </h3>
                    <dl className="mt-4 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                        {CAFE_INFO.schedule.map((item) => (
                            <div
                                key={item.dayIndex}
                                className="flex items-center justify-between py-3 text-sm md:text-base"
                            >
                                <dt className="font-semibold text-[var(--text-primary)]">
                                    {item.dayName}
                                </dt>
                                <dd className="tabular-nums text-[var(--text-secondary)]">
                                    {item.isClosed
                                        ? "Tutup"
                                        : `${item.open} – ${item.close}`}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    );
}
