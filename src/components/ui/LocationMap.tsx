"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { CAFE_INFO } from "@/data/info";

export function LocationMap() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) {
            return;
        }

        const { lat, lng } = CAFE_INFO.coordinates;

        const map = L.map(container, {
            center: [lat, lng],
            zoom: 15,
            scrollWheelZoom: false,
            zoomControl: true,
        });

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>',
            maxZoom: 19,
        }).addTo(map);

        const customIcon = L.divIcon({
            className: "kedai-pin-wrapper",
            html: '<div class="kedai-pin"><span class="kedai-pin-pulse"></span><span class="kedai-pin-core"></span></div>',
            iconSize: [28, 28],
            iconAnchor: [14, 14],
            popupAnchor: [0, -14],
        });

        const marker = L.marker([lat, lng], { icon: customIcon }).addTo(map);
        marker.bindPopup(
            `<div style="font-family: inherit; line-height: 1.4;"><strong>${CAFE_INFO.name}</strong><br/><span style="font-size: 12px;">${CAFE_INFO.address}</span></div>`
        );

        return () => {
            map.remove();
        };
    }, []);

    return (
        <div
            ref={containerRef}
            aria-label={`Peta lokasi ${CAFE_INFO.name} di ${CAFE_INFO.city}`}
            className="kedai-map h-full w-full"
        />
    );
}
