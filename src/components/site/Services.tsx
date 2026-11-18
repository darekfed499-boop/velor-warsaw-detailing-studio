import { ArrowRight, ArrowUpRight, Check, Clock } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { SECTION_IDS, SERVICES, type Service } from "@/lib/site-data";
import { SERVICE_PICK_EVENT, scrollToSection } from "@/lib/scroll";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function ServiceCard({
  service,
  index,
  onOpen,
}: {
  service: Service;
  index: number;
  onOpen: () => void;
}) {
  return (
    <article
      onClick={onOpen}
      className="group relative flex h-full cursor-pointer flex-col overflow-hidden border border-border bg-card transition-colors duration-500 hover:border-primary/50">
      <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/6]">
        <img
          src={service.image}
          alt={service.title}
          width={1200}
          height={1504}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-card-fade" />
        <span className="absolute left-6 top-6 font-display text-sm tracking-[0.2em] text-primary">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="relative -mt-24 flex flex-1 flex-col px-6 pb-7 sm:px-8 sm:pb-8">
        <h3 className="text-2xl font-light text-foreground sm:text-[1.7rem]">{service.title}</h3>
        <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{service.short}</p>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpen();
          }}
          className="mt-7 inline-flex w-fit items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-foreground transition-colors duration-300 hover:text-primary focus-visible:text-primary focus-visible:outline-none"
          aria-label={`Dowiedz się więcej: ${service.title}`}
        >
          Dowiedz się więcej
          <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1.5" />
        </button>
      </div>
      <span
        className="absolute bottom-0 left-0 h-px w-0 bg-primary transition-all duration-700 group-hover:w-full"
        aria-hidden="true"
      />
    </article>
  );
}

export function Services() {
  const [selected, setSelected] = useState<Service | null>(null);

  const bookService = (service: Service) => {
    setSelected(null);
    window.dispatchEvent(new CustomEvent(SERVICE_PICK_EVENT, { detail: service.title }));
    // Let the dialog release its scroll lock before scrolling.
    window.setTimeout(() => scrollToSection(SECTION_IDS.contact), 250);
  };

  return (
    <section
      id={SECTION_IDS.services}
      aria-labelledby="services-title"
      className="relative bg-charcoal py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="services-title"
            eyebrow="Usługi"
            title={
              <>
                Pielęgnacja na <span className="text-primary">najwyższym</span> poziomie.
              </>
            }
          />
          <Reveal delay={150} className="max-w-sm">
            <p className="text-base leading-relaxed text-muted-foreground">
              Od bezpiecznego mycia po pełną ochronę lakieru — każda usługa realizowana jest ręcznie, w
              zamkniętym studiu i z kontrolą każdego etapu.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <li key={service.slug}>
              <Reveal delay={(i % 3) * 120} className="h-full">
                <ServiceCard service={service} index={i} onOpen={() => setSelected(service)} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-h-[92dvh] max-w-4xl gap-0 overflow-y-auto rounded-none border-border bg-card p-0 sm:rounded-none">
          {selected ? (
            <div className="grid md:grid-cols-2">
              <img
                src={selected.image}
                alt=""
                width={1200}
                height={1504}
                className="h-56 w-full object-cover md:h-full"
              />
              <div className="flex flex-col p-7 sm:p-10">
                <p className="eyebrow">Usługa</p>
                <DialogTitle className="mt-4 font-display text-3xl font-light leading-tight tracking-tight text-foreground [font-stretch:112%]">
                  {selected.title}
                </DialogTitle>
                <DialogDescription className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  {selected.long}
                </DialogDescription>
                <ul className="mt-7 space-y-3 border-t border-border pt-7">
                  {selected.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-7 flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  <Clock className="size-4 text-primary" aria-hidden="true" />
                  Orientacyjny czas: {selected.duration}
                </p>
                <Button
                  variant="gold"
                  size="xl"
                  className="mt-8 w-full"
                  onClick={() => bookService(selected)}
                >
                  Zapytaj o tę usługę
                  <ArrowUpRight />
                </Button>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
