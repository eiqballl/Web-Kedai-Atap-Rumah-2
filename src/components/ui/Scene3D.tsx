"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useTheme } from "@/components/providers/ThemeProvider";

export function Scene3D() {
    const { isNight } = useTheme();
    const shouldReduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll();

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 90,
        damping: 24,
        mass: 0.5,
    });

    // Choreography from DESIGN.md:
    // Hero (0%-25%): center-right, full scale
    // Bento Grid (25%-55%): shift right, slightly smaller, rotate ~180deg
    // Menu Section (55%-85%): shift top-left / top-down angle, fade out near Footer (85%-100%)
    const x = useTransform(
        smoothProgress,
        [0, 0.25, 0.55, 0.85, 1],
        ["14vw", "26vw", "32vw", "-30vw", "-34vw"]
    );
    const y = useTransform(
        smoothProgress,
        [0, 0.25, 0.55, 0.85, 1],
        ["4vh", "6vh", "-4vh", "-18vh", "-26vh"]
    );
    const scale = useTransform(
        smoothProgress,
        [0, 0.25, 0.55, 0.85, 1],
        [1, 0.88, 0.82, 0.72, 0.62]
    );
    const rotate = useTransform(
        smoothProgress,
        [0, 0.25, 0.55, 0.85, 1],
        [-6, 45, 180, 290, 340]
    );
    const rotateX = useTransform(
        smoothProgress,
        [0, 0.25, 0.55, 0.85, 1],
        [8, 16, 22, 48, 56]
    );
    const opacity = useTransform(
        smoothProgress,
        [0, 0.15, 0.78, 0.94, 1],
        [0.95, 0.9, 0.75, 0.2, 0]
    );

    const cupBody = isNight ? "#2A231F" : "#FAF7F2";
    const cupShade = isNight ? "#1A1512" : "#E5DCD0";
    const cupRim = isNight ? "#4A3D36" : "#FFFFFF";
    const coffeeCrema = isNight ? "#C68B59" : "#A66A38";
    const coffeeDark = isNight ? "#2D180E" : "#3E2214";
    const accentColor = isNight ? "#E09F5A" : "#2D5A3D";

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center overflow-hidden"
        >
            <motion.div
                style={
                    shouldReduceMotion
                        ? { opacity: 0.7 }
                        : {
                              x,
                              y,
                              scale,
                              rotate,
                              rotateX,
                              opacity,
                              transformPerspective: 1000,
                          }
                }
                className="relative flex h-44 w-44 items-center justify-center will-change-transform md:h-64 md:w-64"
            >
                {/* Ambient glow behind cup */}
                <div
                    className="absolute inset-4 rounded-full blur-2xl transition-colors duration-700"
                    style={{
                        background: isNight
                            ? "radial-gradient(circle, rgba(224,159,90,0.22) 0%, rgba(20,17,15,0) 70%)"
                            : "radial-gradient(circle, rgba(45,90,61,0.14) 0%, rgba(250,247,242,0) 70%)",
                    }}
                />

                {/* Subtle floating animation */}
                <motion.div
                    animate={
                        shouldReduceMotion
                            ? undefined
                            : { y: [-6, 6, -6] }
                    }
                    transition={{
                        duration: 5.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="relative h-full w-full will-change-transform"
                >
                    <svg
                        viewBox="0 0 240 240"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-full w-full drop-shadow-[0_24px_32px_rgba(0,0,0,0.18)]"
                    >
                        <defs>
                            <radialGradient id="saucerGrad" cx="50%" cy="45%" r="55%">
                                <stop offset="0%" stopColor={cupRim} />
                                <stop offset="72%" stopColor={cupBody} />
                                <stop offset="100%" stopColor={cupShade} />
                            </radialGradient>
                            <radialGradient id="cupOuterGrad" cx="35%" cy="30%" r="70%">
                                <stop offset="0%" stopColor={cupRim} />
                                <stop offset="55%" stopColor={cupBody} />
                                <stop offset="100%" stopColor={cupShade} />
                            </radialGradient>
                            <radialGradient id="coffeeGrad" cx="45%" cy="40%" r="60%">
                                <stop offset="0%" stopColor={coffeeCrema} />
                                <stop offset="65%" stopColor={coffeeDark} />
                                <stop offset="100%" stopColor="#1B0E08" />
                            </radialGradient>
                        </defs>

                        {/* Ceramic Saucer */}
                        <ellipse
                            cx="120"
                            cy="126"
                            rx="96"
                            ry="84"
                            fill="url(#saucerGrad)"
                            stroke={cupShade}
                            strokeWidth="2"
                        />
                        <ellipse
                            cx="120"
                            cy="124"
                            rx="68"
                            ry="58"
                            fill="none"
                            stroke={cupShade}
                            strokeWidth="1.5"
                            opacity="0.7"
                        />

                        {/* Cup Handle */}
                        <path
                            d="M178 104 C208 102, 212 138, 178 138"
                            stroke={cupBody}
                            strokeWidth="14"
                            strokeLinecap="round"
                            fill="none"
                        />
                        <path
                            d="M178 104 C208 102, 212 138, 178 138"
                            stroke={cupShade}
                            strokeWidth="2"
                            strokeLinecap="round"
                            fill="none"
                        />

                        {/* Cup Outer Body */}
                        <circle
                            cx="120"
                            cy="118"
                            r="64"
                            fill="url(#cupOuterGrad)"
                            stroke={cupShade}
                            strokeWidth="2"
                        />

                        {/* Cup Inner Rim */}
                        <circle
                            cx="120"
                            cy="118"
                            r="54"
                            fill={cupRim}
                            stroke={cupShade}
                            strokeWidth="1.5"
                        />

                        {/* Espresso / Latte Surface */}
                        <circle cx="120" cy="118" r="49" fill="url(#coffeeGrad)" />

                        {/* Latte Art Rosette */}
                        <path
                            d="M120 88 C108 98, 108 112, 120 118 C132 112, 132 98, 120 88 Z"
                            fill="#F5E6D3"
                            opacity="0.88"
                        />
                        <path
                            d="M120 114 C104 120, 104 132, 120 138 C136 132, 136 120, 120 114 Z"
                            fill="#F5E6D3"
                            opacity="0.78"
                        />
                        <path
                            d="M120 132 C112 138, 114 146, 120 149 C126 146, 128 138, 120 132 Z"
                            fill="#F5E6D3"
                            opacity="0.7"
                        />

                        {/* Subtle Brand Accent Ring on Saucer */}
                        <circle
                            cx="120"
                            cy="126"
                            r="84"
                            stroke={accentColor}
                            strokeWidth="1"
                            strokeDasharray="4 8"
                            opacity="0.45"
                        />
                    </svg>
                </motion.div>
            </motion.div>
        </div>
    );
}
