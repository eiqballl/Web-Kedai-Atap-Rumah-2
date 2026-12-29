"use client";

import { useRef } from "react";
import type { MouseEvent, ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { TILT_SPRING } from "@/lib/motion";

interface TiltCardProps {
    children: ReactNode;
    className?: string;
    maxTilt?: number;
}

export function TiltCard({
    children,
    className = "",
    maxTilt = 6,
}: TiltCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const shouldReduceMotion = useReducedMotion();

    const rawRotateX = useMotionValue(0);
    const rawRotateY = useMotionValue(0);

    const rotateX = useSpring(rawRotateX, TILT_SPRING);
    const rotateY = useSpring(rawRotateY, TILT_SPRING);

    const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
        if (shouldReduceMotion || !cardRef.current) {
            return;
        }
        const rect = cardRef.current.getBoundingClientRect();
        const relativeX = (event.clientX - rect.left) / rect.width;
        const relativeY = (event.clientY - rect.top) / rect.height;

        const tiltY = (relativeX - 0.5) * 2 * maxTilt;
        const tiltX = (0.5 - relativeY) * 2 * maxTilt;

        rawRotateX.set(tiltX);
        rawRotateY.set(tiltY);
    };

    const handleMouseLeave = () => {
        rawRotateX.set(0);
        rawRotateY.set(0);
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: 1000 }}
            className={className}
        >
            <motion.div
                style={
                    shouldReduceMotion
                        ? undefined
                        : {
                              rotateX,
                              rotateY,
                              transformStyle: "preserve-3d",
                          }
                }
                className="h-full w-full will-change-transform"
            >
                {children}
            </motion.div>
        </div>
    );
}
