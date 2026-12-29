export type MenuCategory = "Coffee" | "Non-Coffee" | "Heavy Meals" | "Snacks";

export interface MenuItem {
    id: string;
    name: string;
    category: MenuCategory;
    price: number;
    description: string;
    image: string;
    badge?: string;
    notes?: string[];
    isSignature?: boolean;
}

export interface GalleryItem {
    id: string;
    title: string;
    caption: string;
    daySrc: string;
    nightSrc: string;
    aspectRatio: "portrait" | "landscape" | "square";
}
