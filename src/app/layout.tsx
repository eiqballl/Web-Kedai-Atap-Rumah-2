import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

const playfairDisplay = Playfair_Display({
    subsets: ["latin"],
    weight: ["500", "600", "700"],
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
    title: "Kedai Atap — Interactive Brand Showcase & Digital Menu",
    description:
        "Kedai kopi di Samarinda dengan suasana siang yang tenang dan malam yang hangat. Jelajahi menu digital dan atmosfer Kedai Atap Rumah 2.",
};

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
            <body className="min-h-screen antialiased selection:bg-[var(--accent-primary)] selection:text-white">
                <MotionConfig reducedMotion="user">
                    <ThemeProvider>{children}</ThemeProvider>
                </MotionConfig>
            </body>
        </html>
    );
}
