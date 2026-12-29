import { Footer } from "@/components/layout/Footer";
import { MobileBar } from "@/components/layout/MobileBar";
import { Navbar } from "@/components/layout/Navbar";
import { Ambience } from "@/components/sections/Ambience";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { MenuSection } from "@/components/sections/MenuSection";
import { Visit } from "@/components/sections/Visit";
import { CupStage } from "@/components/ui/CupStage";

export default function HomePage() {
    return (
        <>
            <Navbar />
            <main className="relative">
                <Hero />
                <MenuSection />
                <Ambience />
                <Gallery />
                <Visit />
            </main>
            <Footer />
            <MobileBar />
            <CupStage />
        </>
    );
}
