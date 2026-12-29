import type { Transition } from "framer-motion";

export const EDITORIAL_EASE: readonly [number, number, number, number] = [0.22, 1, 0.36, 1];

export const THEME_TRANSITION_DURATION = 0.6;
export const CROSSFADE_DURATION = 0.65;

export const EDITORIAL_TRANSITION: Transition = {
    duration: THEME_TRANSITION_DURATION,
    ease: EDITORIAL_EASE,
};

export const CROSSFADE_TRANSITION: Transition = {
    duration: CROSSFADE_DURATION,
    ease: EDITORIAL_EASE,
};

export const TILT_SPRING: Transition = {
    type: "spring",
    stiffness: 260,
    damping: 22,
    mass: 0.6,
};

export const LAYOUT_SPRING: Transition = {
    type: "spring",
    stiffness: 350,
    damping: 30,
};
