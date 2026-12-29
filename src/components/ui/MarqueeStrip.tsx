"use client";

const TICKER_ITEMS: readonly string[] = [
    "KOPI SUSU ATAP AREN",
    "SAMARINDA",
    "NYAMAN BUAT NUGAS",
    "BUKA SETIAP HARI",
] as const;

export function MarqueeStrip() {
    return (
        <div
            aria-label="Sorotan Kedai Atap Rumah 2"
            className="section-block group relative z-20 flex w-full overflow-hidden border-y border-[var(--border-hairline)] bg-[var(--sec-hero-accent)] py-3.5 text-[var(--sec-hero-on-accent)] select-none"
        >
            <div className="flex shrink-0 items-center gap-8 pr-8 will-change-transform animate-[marquee_24s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
                {TICKER_ITEMS.map((item, idx) => (
                    <span
                        key={`t1-${idx}`}
                        className="inline-flex items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.16em] md:text-xs"
                    >
                        <span>{item}</span>
                        <span aria-hidden="true" className="text-sm opacity-80">
                            ✦
                        </span>
                    </span>
                ))}
            </div>
            <div
                aria-hidden="true"
                className="flex shrink-0 items-center gap-8 pr-8 will-change-transform animate-[marquee_24s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none"
            >
                {TICKER_ITEMS.map((item, idx) => (
                    <span
                        key={`t2-${idx}`}
                        className="inline-flex items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.16em] md:text-xs"
                    >
                        <span>{item}</span>
                        <span aria-hidden="true" className="text-sm opacity-80">
                            ✦
                        </span>
                    </span>
                ))}
            </div>
        </div>
    );
}
