import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AmbientGallery } from "@/components/sections/AmbientGallery";
import { BentoVibe } from "@/components/sections/BentoVibe";
import { Hero } from "@/components/sections/Hero";
import { MenuSection } from "@/components/sections/MenuSection";
import { Scene3D } from "@/components/ui/Scene3D";

export default function HomePage() {
    return (
        <>
            <Scene3D />
            <Navbar />
            <main className="relative">
                <Hero />
                <BentoVibe />
                <MenuSection />
                <AmbientGallery />
            </main>
            <Footer />
        </>
    );
}
