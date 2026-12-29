"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

interface CupIllustrationProps {
    className?: string;
}

export function StaticCoffeeCup({ className = "" }: CupIllustrationProps) {
    return (
        <svg
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className={className}
        >
            {/* Ceramic Saucer */}
            <ellipse
                cx="100"
                cy="104"
                rx="78"
                ry="68"
                fill="var(--bg-surface)"
                stroke="var(--border-control)"
                strokeWidth="2"
            />
            <ellipse
                cx="100"
                cy="102"
                rx="56"
                ry="48"
                fill="none"
                stroke="var(--border-subtle)"
                strokeWidth="1.5"
            />

            {/* Cup Handle */}
            <path
                d="M148 88 C174 86, 176 116, 148 116"
                stroke="var(--bg-surface)"
                strokeWidth="12"
                strokeLinecap="round"
                fill="none"
            />
            <path
                d="M148 88 C174 86, 176 116, 148 116"
                stroke="var(--border-control)"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
            />

            {/* Cup Outer Body & Rim */}
            <circle
                cx="100"
                cy="100"
                r="52"
                fill="var(--bg-surface)"
                stroke="var(--border-control)"
                strokeWidth="2"
            />
            <circle
                cx="100"
                cy="100"
                r="44"
                fill="var(--bg-base)"
                stroke="var(--border-subtle)"
                strokeWidth="1.5"
            />

            {/* Coffee Surface */}
            <circle cx="100" cy="100" r="39" fill="var(--text-primary)" />

            {/* Minimal Latte Art */}
            <path
                d="M100 76 C90 84, 90 96, 100 100 C110 96, 110 84, 100 76 Z"
                fill="var(--bg-surface)"
                opacity="0.85"
            />
            <path
                d="M100 97 C87 102, 87 112, 100 117 C113 112, 113 102, 100 97 Z"
                fill="var(--bg-surface)"
                opacity="0.75"
            />

            {/* Accent Ring */}
            <circle
                cx="100"
                cy="104"
                r="68"
                stroke="var(--accent)"
                strokeWidth="1.25"
                strokeDasharray="4 7"
                opacity="0.55"
            />
        </svg>
    );
}

export function Scene3D() {
    const shouldReduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll();

    // Moves only during Hero -> Menu transition and fades out before menu list
    const y = useTransform(scrollYProgress, [0, 0.14, 0.25], ["0vh", "10vh", "18vh"]);
    const x = useTransform(scrollYProgress, [0, 0.14, 0.25], ["0vw", "-4vw", "-8vw"]);
    const scale = useTransform(scrollYProgress, [0, 0.14, 0.25], [1, 0.86, 0.68]);
    const rotate = useTransform(scrollYProgress, [0, 0.14, 0.25], [-8, 52, 128]);
    const opacity = useTransform(scrollYProgress, [0, 0.12, 0.23], [0.92, 0.72, 0]);

    if (shouldReduceMotion) {
        return (
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-24 right-5 z-10 h-24 w-24 md:top-28 md:right-12 md:h-40 md:w-40"
            >
                <StaticCoffeeCup className="h-full w-full" />
            </div>
        );
    }

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none fixed top-24 right-5 z-10 h-24 w-24 md:top-28 md:right-12 md:h-44 md:w-44"
        >
            <motion.div
                style={{
                    x,
                    y,
                    scale,
                    rotate,
                    opacity,
                }}
                className="h-full w-full will-change-transform"
            >
                <StaticCoffeeCup className="h-full w-full" />
            </motion.div>
        </div>
    );
}
