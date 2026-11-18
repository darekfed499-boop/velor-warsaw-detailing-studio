import { Crosshair, FlaskConical, Fingerprint, Users } from "lucide-react";

import { FEATURES, SECTION_IDS } from "@/lib/site-data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const ICONS = [Fingerprint, FlaskConical, Crosshair, Users];

export function WhyUs() {
  return (
    <section
      id={SECTION_IDS.why}
      aria-labelledby="why-title"
      className="relative bg-charcoal py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="why-title"
          eyebrow="Dlaczego VELOR"
          align="center"
          title={
            <>
              Standard, który <span className="text-primary">czuć</span> w każdym detalu.
            </>
          }
        />

        <ul className="mt-16 grid border-l border-t border-border sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {FEATURES.map((feature, i) => {
            const Icon = ICONS[i] ?? Fingerprint;
            return (
              <li key={feature.title} className="border-b border-r border-border">
                <Reveal
                  delay={i * 110}
                  className="group relative h-full overflow-hidden p-8 transition-colors duration-700 hover:bg-background sm:p-10"
                >
                  <span
                    className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-primary transition-transform duration-700 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <div className="flex items-start justify-between">
                    <span className="flex size-14 items-center justify-center border border-border text-primary transition-colors duration-500 group-hover:border-primary">
                      <Icon className="size-6" strokeWidth={1.25} aria-hidden="true" />
                    </span>
                    <span className="font-display text-sm text-muted-foreground">0{i + 1}</span>
                  </div>
                  <h3 className="mt-10 text-xl font-light text-foreground sm:text-2xl">{feature.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{feature.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
