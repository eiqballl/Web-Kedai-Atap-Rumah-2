import { CupDock } from "@/components/ui/CupDock";
import { ThemeCrossfadeImage } from "@/components/ui/ThemeCrossfadeImage";
import { GALLERY_ITEMS } from "@/data/gallery";

export function Gallery() {
    return (
        <section
            id="galeri"
            className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 md:px-10 md:py-24"
        >
            <div className="flex items-center justify-between gap-4 sm:gap-6">
                <div className="min-w-0 flex-1 max-w-2xl">
                    <h2 className="font-display text-[30px] leading-[1.15] text-[var(--text-primary)] md:text-[44px]">
                        Sudut ruang
                    </h2>
                    <p className="mt-3 max-w-[65ch] text-sm leading-[1.5] text-[var(--text-secondary)]">
                        Geser ke samping untuk melihat beberapa sudut tempat duduk. Foto
                        berikut masih berupa contoh.
                    </p>
                </div>

                <CupDock className="w-28 md:w-52" />
            </div>

            <div
                tabIndex={0}
                aria-label="Galeri foto suasana kedai, geser ke samping"
                className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
                {GALLERY_ITEMS.map((item) => (
                    <figure
                        key={item.id}
                        className="w-[80vw] shrink-0 snap-start sm:w-[46vw] lg:w-[340px]"
                    >
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px]">
                            <ThemeCrossfadeImage
                                daySrc={item.daySrc}
                                nightSrc={item.nightSrc}
                                alt={item.alt}
                                sizes="(max-width: 640px) 80vw, (max-width: 1024px) 46vw, 340px"
                                className="h-full w-full"
                            />
                        </div>
                        <figcaption className="mt-3">
                            <p className="text-base font-semibold text-[var(--text-primary)]">
                                {item.title}
                            </p>
                            <p className="mt-1 text-sm leading-[1.5] text-[var(--text-secondary)]">
                                {item.caption}
                            </p>
                        </figcaption>
                    </figure>
                ))}
            </div>
        </section>
    );
}
