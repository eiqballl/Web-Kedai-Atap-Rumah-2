"use client";

import type { ReactNode } from "react";

interface MarqueeProps {
    children: ReactNode;
    durationSeconds?: number;
    reverse?: boolean;
    pauseOnHover?: boolean;
    className?: string;
}

export function Marquee({
    children,
    durationSeconds = 32,
    reverse = false,
    pauseOnHover = true,
    className = "",
}: MarqueeProps) {
    return (
        <div
            className={`group flex w-full overflow-hidden select-none ${className}`}
            style={
                {
                    "--marquee-duration": `${durationSeconds}s`,
                } as React.CSSProperties
            }
        >
            <div
                className={`flex shrink-0 items-center gap-8 pr-8 will-change-transform animate-[marquee_var(--marquee-duration)_linear_infinite] ${
                    reverse ? "[animation-direction:reverse]" : ""
                } ${pauseOnHover ? "group-hover:[animation-play-state:paused]" : ""}`}
            >
                {children}
            </div>
            <div
                aria-hidden="true"
                className={`flex shrink-0 items-center gap-8 pr-8 will-change-transform animate-[marquee_var(--marquee-duration)_linear_infinite] ${
                    reverse ? "[animation-direction:reverse]" : ""
                } ${pauseOnHover ? "group-hover:[animation-play-state:paused]" : ""}`}
            >
                {children}
            </div>
        </div>
    );
}
