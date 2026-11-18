import { ArrowUpRight } from "lucide-react";

import bandImage from "@/assets/gallery-after.jpg";
import { Button } from "@/components/ui/button";
import { SECTION_IDS } from "@/lib/site-data";
import { Reveal } from "./Reveal";
import { SectionLink } from "./SectionLink";

export function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden">
      <img
        src={bandImage}
        alt=""
        width={1600}
        height={1008}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-overlay" />
      <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-10 px-5 py-28 sm:px-8 sm:py-36 lg:flex-row lg:items-end lg:justify-between lg:px-12">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Zarezerwuj termin</p>
          <h2
            id="cta-title"
            className="mt-6 text-balance text-4xl font-light leading-[1.05] text-foreground sm:text-5xl lg:text-6xl"
          >
            Twój samochód zasługuje na <span className="text-gold-gradient">coś więcej.</span>
          </h2>
        </Reveal>
        <Reveal delay={150}>
          <Button asChild variant="gold" size="xl">
            <SectionLink section={SECTION_IDS.contact}>
              Umów wizytę
              <ArrowUpRight />
            </SectionLink>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
