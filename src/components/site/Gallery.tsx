import { Plus } from "lucide-react";
import { useState } from "react";

import after from "@/assets/gallery-after.jpg";
import before from "@/assets/gallery-before.jpg";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { GALLERY, SECTION_IDS, type GalleryItem } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { BeforeAfter } from "./BeforeAfter";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Gallery() {
  const [active, setActive] = useState<GalleryItem | null>(null);

  return (
    <section
      id={SECTION_IDS.gallery}
      aria-labelledby="gallery-title"
      className="relative py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="gallery-title"
          eyebrow="Realizacje"
          title={
            <>
              Różnicę widać <span className="text-primary">w każdym odbiciu.</span>
            </>
          }
          intro="Przesuń suwak, aby zobaczyć efekt korekty lakieru i kompleksowego detailingu. Poniżej wybrane ujęcia z naszego studia."
        />

        <Reveal className="mt-16 lg:mt-20">
          <BeforeAfter
            before={before}
            after={after}
            beforeAlt="Czerwone coupé przed detailingiem — matowy lakier z zabrudzeniami i rysami"
            afterAlt="To samo czerwone coupé po detailingu — lustrzany połysk lakieru"
          />
          <div className="mt-5 flex flex-col justify-between gap-2 text-sm text-muted-foreground sm:flex-row">
            <p>
              <span className="text-foreground">Coupé GT</span> — mycie detailingowe, korekta lakieru,
              powłoka ceramiczna
            </p>
            <p className="text-xs uppercase tracking-[0.2em]">Zdjęcia poglądowe</p>
          </div>
        </Reveal>

        <ul className="mt-6 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:gap-4 md:grid-cols-12 lg:auto-rows-[240px]">
          {GALLERY.map((item, i) => (
            <li key={item.title} className={cn(item.layout)}>
              <Reveal delay={(i % 3) * 100} className="h-full">
                <button
                  type="button"
                  onClick={() => setActive(item)}
                  className="group relative block h-full w-full overflow-hidden bg-card text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                  aria-label={`Powiększ zdjęcie: ${item.title}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-all duration-[1.4s] ease-out group-hover:scale-105 group-hover:brightness-110"
                  />
                  <div className="absolute inset-0 bg-card-fade opacity-60 transition-opacity duration-700 group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between gap-4 p-4 opacity-90 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100 sm:p-6">
                    <div>
                      <p className="eyebrow text-[0.6rem]">{item.tag}</p>
                      <p className="mt-2 hidden text-sm font-medium text-foreground sm:block sm:text-base">
                        {item.title}
                      </p>
                    </div>
                    <span className="flex size-10 shrink-0 scale-75 items-center justify-center rounded-full border border-primary text-primary opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                      <Plus className="size-4" />
                    </span>
                  </div>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={active !== null} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className="max-w-6xl gap-0 rounded-none border-border bg-card p-0 sm:rounded-none">
          {active ? (
            <figure>
              <img
                src={active.image}
                alt={active.title}
                className="max-h-[78dvh] w-full object-contain bg-background"
              />
              <figcaption className="flex flex-col gap-1 p-5 sm:p-6">
                <DialogTitle className="text-base font-medium text-foreground">{active.title}</DialogTitle>
                <DialogDescription className="eyebrow text-[0.6rem]">
                  {active.tag} · zdjęcie poglądowe
                </DialogDescription>
              </figcaption>
            </figure>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
