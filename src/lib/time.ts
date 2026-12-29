import type { OpeningHours } from "@/types";

export type ThemeMode = "day" | "night";

export interface OpeningStatus {
    isOpen: boolean;
    label: string;
}

const WITA_TIMEZONE = "Asia/Makassar";

const WEEKDAY_MAP: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
};

export function getWitaDateParts(date: Date = new Date()): {
    hour: number;
    minute: number;
    weekdayIndex: number;
} {
    const formatter = new Intl.DateTimeFormat("en-US", {
        timeZone: WITA_TIMEZONE,
        weekday: "short",
        hour: "numeric",
        minute: "numeric",
        hour12: false,
    });

    const parts = formatter.formatToParts(date);
    let hour = 12;
    let minute = 0;
    let weekdayIndex = 0;

    for (const part of parts) {
        if (part.type === "hour") {
            const parsed = Number.parseInt(part.value, 10);
            hour = parsed === 24 ? 0 : parsed;
        } else if (part.type === "minute") {
            minute = Number.parseInt(part.value, 10);
        } else if (part.type === "weekday") {
            weekdayIndex = WEEKDAY_MAP[part.value] ?? 0;
        }
    }

    return { hour, minute, weekdayIndex };
}

export function getAutoThemeForWita(date: Date = new Date()): ThemeMode {
    const { hour } = getWitaDateParts(date);
    return hour >= 18 || hour < 6 ? "night" : "day";
}

function parseMinutes(hhmm: string): number {
    const [hoursStr, minutesStr] = hhmm.split(":");
    const hours = Number.parseInt(hoursStr ?? "0", 10);
    const minutes = Number.parseInt(minutesStr ?? "0", 10);
    return hours * 60 + minutes;
}

export function getOpeningStatusWita(
    schedule: readonly OpeningHours[],
    date: Date = new Date()
): OpeningStatus {
    const { hour, minute, weekdayIndex } = getWitaDateParts(date);
    const nowMinutes = hour * 60 + minute;

    const today = schedule.find((item) => item.dayIndex === weekdayIndex);
    if (!today || today.isClosed) {
        const nextDay = schedule.find(
            (item) =>
                !item.isClosed &&
                item.dayIndex === (weekdayIndex + 1) % 7
        );
        return {
            isOpen: false,
            label: nextDay
                ? `Tutup hari ini, buka ${nextDay.dayName} pukul ${nextDay.open}`
                : "Tutup hari ini",
        };
    }

    const openMinutes = parseMinutes(today.open);
    const closeMinutes = parseMinutes(today.close);

    if (nowMinutes >= openMinutes && nowMinutes < closeMinutes) {
        return {
            isOpen: true,
            label: `Buka, tutup pukul ${today.close}`,
        };
    }

    if (nowMinutes < openMinutes) {
        return {
            isOpen: false,
            label: `Tutup, buka pukul ${today.open}`,
        };
    }

    const tomorrow = schedule.find(
        (item) => !item.isClosed && item.dayIndex === (weekdayIndex + 1) % 7
    );
    return {
        isOpen: false,
        label: tomorrow
            ? `Tutup, buka besok pukul ${tomorrow.open}`
            : "Tutup untuk hari ini",
    };
}
