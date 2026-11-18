import { Quote } from "lucide-react";

import { DEMO_TESTIMONIALS, SECTION_IDS } from "@/lib/site-data";
import { DemoBadge } from "./DemoBadge";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Testimonials() {
  return (
    <section
      id={SECTION_IDS.testimonials}
      aria-labelledby="testimonials-title"
      className="relative bg-charcoal py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="testimonials-title"
          eyebrow="Opinie"
          title={
            <>
              Co mogliby powiedzieć <span className="text-primary">nasi klienci.</span>
            </>
          }
          intro="Poniższe opinie są przykładowymi treściami demonstracyjnymi. Osoby są fikcyjne, a wypowiedzi nie pochodzą od prawdziwych klientów."
        />

        <ul className="mt-16 grid gap-6 lg:mt-20 lg:grid-cols-3">
          {DEMO_TESTIMONIALS.map((t, i) => (
            <li key={t.name}>
              <Reveal delay={i * 120} className="h-full">
                <figure className="flex h-full flex-col border border-border bg-background p-8 transition-colors duration-500 hover:border-primary/40 sm:p-10">
                  <div className="flex items-center justify-between">
                    <Quote className="size-8 text-primary" strokeWidth={1} aria-hidden="true" />
                    <DemoBadge label="Opinia demo" />
                  </div>
                  <blockquote className="mt-8 flex-1 text-lg font-light leading-relaxed text-foreground">
                    „{t.quote}”
                  </blockquote>
                  <figcaption className="mt-10 flex items-center gap-4 border-t border-border pt-6">
                    <span
                      className="flex size-11 items-center justify-center rounded-full border border-primary/50 font-display text-sm text-primary"
                      aria-hidden="true"
                    >
                      {t.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-foreground">{t.name}</span>
                      <span className="block text-xs text-muted-foreground">
                        {t.car} · postać fikcyjna
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
