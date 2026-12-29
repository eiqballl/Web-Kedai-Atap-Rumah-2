import type { Transition } from "framer-motion";

export const EDITORIAL_EASE: readonly [number, number, number, number] = [0.22, 1, 0.36, 1];

export const THEME_DURATION = 0.6;
export const INDICATOR_DURATION = 0.25;
export const MODAL_DURATION = 0.25;
export const HOVER_DURATION = 0.15;

export const THEME_TRANSITION: Transition = {
    duration: THEME_DURATION,
    ease: EDITORIAL_EASE,
};

export const INDICATOR_TRANSITION: Transition = {
    duration: INDICATOR_DURATION,
    ease: EDITORIAL_EASE,
};

export const MODAL_TRANSITION: Transition = {
    duration: MODAL_DURATION,
    ease: EDITORIAL_EASE,
};
