export type MenuCategory = "Coffee" | "Non-Coffee" | "Heavy Meals" | "Snacks";

export type TemperatureOption = "Panas" | "Dingin";

export interface MenuItem {
    id: string;
    name: string;
    category: MenuCategory;
    price: number;
    description: string;
    temperatureOptions?: readonly TemperatureOption[];
    allergens?: readonly string[];
    isExample: boolean;
    // Optional fields kept for compatibility until Fase 3 UI migration completes.
    image?: string;
    badge?: string;
    notes?: readonly string[];
}

export interface GalleryItem {
    id: string;
    title: string;
    caption: string;
    alt: string;
    daySrc: string;
    nightSrc: string;
    isExample: boolean;
}

export interface OpeningHours {
    dayIndex: number; // 0 = Minggu, 1 = Senin, ..., 6 = Sabtu
    dayName: string;
    open: string; // HH:mm (WITA)
    close: string; // HH:mm (WITA)
    isClosed?: boolean;
}

export interface AmbienceHighlight {
    id: string;
    title: string;
    description: string;
}

export interface CafeInfo {
    name: string;
    city: string;
    address: string;
    coordinates: {
        lat: number;
        lng: number;
    };
    mapsUrl: string;
    whatsappNumber: string;
    whatsappMessage: string;
    schedule: readonly OpeningHours[];
    heroPhoto: {
        daySrc: string;
        nightSrc: string;
        alt: string;
        isExample: boolean;
    };
    ambiencePhoto: {
        daySrc: string;
        nightSrc: string;
        alt: string;
        isExample: boolean;
    };
    ambienceHighlights: readonly AmbienceHighlight[];
    isExampleData: boolean;
}
