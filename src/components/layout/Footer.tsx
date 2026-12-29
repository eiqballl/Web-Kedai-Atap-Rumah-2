import { CAFE_INFO } from "@/data/info";

export function Footer() {
    return (
        <footer className="section-block relative z-0 border-t border-[var(--border-hairline)] bg-[var(--sec-visit-bg)] pb-28 text-[var(--sec-visit-text)] md:pb-12">
            <div className="relative z-20 mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 pt-8 text-xs text-[var(--text-secondary)] md:flex-row md:items-center md:px-10">
                <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    {CAFE_INFO.name} — {CAFE_INFO.city}
                </p>
                <p>
                    Portofolio konsep redesign, bukan situs resmi {CAFE_INFO.name}.
                    Sebagian foto dan data menu masih berupa contoh.
                </p>
            </div>
        </footer>
    );
}
