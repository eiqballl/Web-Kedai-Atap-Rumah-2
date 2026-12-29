import { MapPin, MessageCircle, UtensilsCrossed } from "lucide-react";
import { CAFE_INFO, getWhatsAppReservationUrl } from "@/data/info";

export function MobileBar() {
    const whatsappUrl = getWhatsAppReservationUrl();

    return (
        <nav
            aria-label="Navigasi cepat ponsel"
            className="pb-safe fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[0_-4px_20px_rgba(0,0,0,0.08)] md:hidden"
        >
            <div className="grid grid-cols-3">
                <a
                    href="#menu"
                    className="flex min-h-[52px] flex-col items-center justify-center gap-1 text-xs font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)]"
                >
                    <UtensilsCrossed className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    <span>Menu</span>
                </a>

                <a
                    href={CAFE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[52px] flex-col items-center justify-center gap-1 border-x border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)]"
                >
                    <MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    <span>Arah</span>
                </a>

                <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[52px] flex-col items-center justify-center gap-1 text-xs font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)]"
                >
                    <MessageCircle className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    <span>WhatsApp</span>
                </a>
            </div>
        </nav>
    );
}
