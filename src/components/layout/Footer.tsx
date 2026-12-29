import { CAFE_INFO } from "@/data/info";

export function Footer() {
    return (
        <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] pb-20 md:pb-0">
            <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 px-5 py-8 text-sm text-[var(--text-secondary)] md:flex-row md:items-center md:px-10">
                <p>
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
