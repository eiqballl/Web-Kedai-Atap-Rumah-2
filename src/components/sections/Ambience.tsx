"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CupDock } from "@/components/ui/CupDock";
import { ThemeCrossfadeImage } from "@/components/ui/ThemeCrossfadeImage";
import { CAFE_INFO } from "@/data/info";
import { THEME_TRANSITION } from "@/lib/motion";

const ROOF_CLOSED_CLIP = "polygon(50% 82%, 50% 82%, 50% 82%, 50% 82%, 50% 82%)";
const ROOF_OPEN_CLIP = "polygon(0% 0%, 100% 0%, 100% 100%, 50% 100%, 0% 100%)";

export function Ambience() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section
            id="suasana"
            className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 md:px-10 md:py-24"
        >
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-7">
                    <motion.div
                        initial={
                            shouldReduceMotion
                                ? false
                                : { clipPath: ROOF_CLOSED_CLIP, opacity: 0.7 }
                        }
                        whileInView={{ clipPath: ROOF_OPEN_CLIP, opacity: 1 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={THEME_TRANSITION}
                        className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px]"
                    >
                        <ThemeCrossfadeImage
                            daySrc={CAFE_INFO.ambiencePhoto.daySrc}
                            nightSrc={CAFE_INFO.ambiencePhoto.nightSrc}
                            alt={CAFE_INFO.ambiencePhoto.alt}
                            sizes="(max-width: 1024px) 100vw, 58vw"
                            className="h-full w-full"
                        />
                    </motion.div>
                    {CAFE_INFO.ambiencePhoto.isExample ? (
                        <p className="mt-2.5 text-sm text-[var(--text-secondary)]">
                            Contoh foto suasana siang dan malam — akan diganti foto asli kedai.
                        </p>
                    ) : null}
                </div>

                <div className="space-y-6 lg:col-span-5">
                    <div>
                        <CupDock className="mb-4 w-36 md:w-60" />
                        <h2 className="font-display text-[30px] leading-[1.15] text-[var(--text-primary)] md:text-[44px]">
                            Suasana di bawah atap
                        </h2>
                    </div>

                    {CAFE_INFO.ambienceHighlights.map((item) => (
                        <div
                            key={item.id}
                            className="border-b border-[var(--border-subtle)] pb-5 last:border-b-0 last:pb-0"
                        >
                            <h3 className="text-[18px] leading-[1.35] font-semibold text-[var(--text-primary)] md:text-[20px]">
                                {item.title}
                            </h3>
                            <p className="mt-1.5 max-w-[65ch] text-base leading-[1.6] text-[var(--text-secondary)]">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
