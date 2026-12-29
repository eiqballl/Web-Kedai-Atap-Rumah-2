import type { GalleryItem } from "@/types";

export const GALLERY_ITEMS: readonly GalleryItem[] = [
    {
        id: "gallery-rooftop-terrace",
        title: "Teras Atap Utama",
        caption: "Angin sejuk sore hari hingga lampu hangat di bawah langit Samarinda.",
        daySrc: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80",
        nightSrc: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
        aspectRatio: "landscape",
    },
    {
        id: "gallery-coffee-bar",
        title: "Slow Bar & Espresso",
        caption: "Setiap cangkir diracik dengan presisi di balik meja kayu minimalis.",
        daySrc: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80",
        nightSrc: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80",
        aspectRatio: "portrait",
    },
    {
        id: "gallery-window-corner",
        title: "Sudut Baca & Kerja",
        caption: "Cahaya alami melimpah di siang hari, temaram intim saat malam tiba.",
        daySrc: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=80",
        nightSrc: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1200&q=80",
        aspectRatio: "square",
    },
    {
        id: "gallery-manual-brew",
        title: "Ritual Seduh Manual",
        caption: "Aroma biji sangrai lokal dan nusantara yang menemani percakapan.",
        daySrc: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80",
        nightSrc: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=80",
        aspectRatio: "portrait",
    },
    {
        id: "gallery-communal-table",
        title: "Meja Komunal",
        caption: "Ruang temu komunitas kreatif, diskusi santai, dan malam akustik.",
        daySrc: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1200&q=80",
        nightSrc: "https://images.unsplash.com/photo-1525610553991-2bede1a236e2?auto=format&fit=crop&w=1200&q=80",
        aspectRatio: "landscape",
    },
    {
        id: "gallery-evening-lounge",
        title: "Atap Senja",
        caption: "Transisi paling tenang saat lampu gantung mulai menyala satu per satu.",
        daySrc: "https://images.unsplash.com/photo-1493857671505-72967e2e2760?auto=format&fit=crop&w=1200&q=80",
        nightSrc: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
        aspectRatio: "square",
    },
] as const;
