import type { CafeInfo } from "@/types";

export const CAFE_INFO: CafeInfo = {
    name: "Kedai Atap Rumah 2",
    city: "Samarinda, Kalimantan Timur",
    address: "Jl. Kedondong Dalam No. 18, Samarinda Ulu (Data contoh)",
    // Koordinat contoh sekitar area Samarinda Ulu
    coordinates: {
        lat: -0.4785,
        lng: 117.1365,
    },
    mapsUrl: "https://maps.google.com/?q=Samarinda+Ulu+Kalimantan+Timur",
    whatsappNumber: "6281200000000",
    whatsappMessage: "Halo, saya mau reservasi untuk … orang pada …",
    schedule: [
        { dayIndex: 1, dayName: "Senin", open: "08:00", close: "23:00" },
        { dayIndex: 2, dayName: "Selasa", open: "08:00", close: "23:00" },
        { dayIndex: 3, dayName: "Rabu", open: "08:00", close: "23:00" },
        { dayIndex: 4, dayName: "Kamis", open: "08:00", close: "23:00" },
        { dayIndex: 5, dayName: "Jumat", open: "08:00", close: "23:00" },
        { dayIndex: 6, dayName: "Sabtu", open: "08:00", close: "23:00" },
        { dayIndex: 0, dayName: "Minggu", open: "08:00", close: "23:00" },
    ],
    heroPhoto: {
        daySrc: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1800&q=85",
        nightSrc: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=85",
        alt: "Contoh foto tampak Kedai Atap Rumah 2 pada siang dan malam hari",
        isExample: true,
    },
    ambiencePhoto: {
        daySrc: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1400&q=80",
        nightSrc: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1400&q=80",
        alt: "Contoh foto suasana ruang duduk dan meja bar Kedai Atap Rumah 2",
        isExample: true,
    },
    ambienceHighlights: [
        {
            id: "highlight-day-night",
            title: "Siang sejuk, malam hangat",
            description:
                "Cahaya alami di siang hari berganti pencahayaan lampu teras saat senja tiba.",
        },
        {
            id: "highlight-seating",
            title: "Area dalam dan teras (Contoh)",
            description:
                "Pilihan meja untuk datang sendiri maupun berkumpul bersama teman.",
        },
        {
            id: "highlight-location",
            title: "Di Samarinda Ulu (Contoh)",
            description:
                "Mudah dijangkau dan kamu bisa cek rute langsung lewat Google Maps.",
        },
    ],
    isExampleData: true,
} as const;

export function getWhatsAppReservationUrl(): string {
    const encoded = encodeURIComponent(CAFE_INFO.whatsappMessage);
    return `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encoded}`;
}
