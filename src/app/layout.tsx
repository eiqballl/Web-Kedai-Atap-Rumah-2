import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

const playfairDisplay = Playfair_Display({
    subsets: ["latin"],
    weight: ["600", "700"],
    style: ["normal", "italic"],
    variable: "--font-playfair",
    display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-jakarta",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Kedai Atap Rumah 2 — Etalase & Menu Digital",
    description:
        "Satu kedai, dua suasana di Samarinda. Lihat tampilan siang dan malam, daftar menu lengkap, jam buka WITA, dan petunjuk arah ke Kedai Atap Rumah 2.",
};

const THEME_INIT_SCRIPT = `(function(){try{var s=window.localStorage.getItem("kedai-atap-theme");if(s==="day"||s==="night"){document.documentElement.setAttribute("data-theme",s);return;}var h=parseInt(new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Makassar",hour:"numeric",hour12:false}).format(new Date()),10);if(h===24)h=0;var t=(h>=18||h<6)?"night":"day";document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

interface RootLayoutProps {
    children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
    return (
        <html
            lang="id"
            data-theme="day"
            suppressHydrationWarning
            className={`${playfairDisplay.variable} ${plusJakartaSans.variable}`}
        >
            <head>
                <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
            </head>
            <body className="min-h-screen antialiased selection:bg-[var(--sec-hero-accent)] selection:text-[var(--sec-hero-on-accent)]">
                <MotionProvider>
                    <ThemeProvider>{children}</ThemeProvider>
                </MotionProvider>
            </body>
        </html>
    );
}
