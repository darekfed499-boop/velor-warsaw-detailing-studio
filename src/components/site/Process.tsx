import { PROCESS, SECTION_IDS } from "@/lib/site-data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Process() {
  return (
    <section id={SECTION_IDS.process} aria-labelledby="process-title" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="process-title"
          eyebrow="Proces"
          title={
            <>
              Cztery kroki do <span className="text-primary">perfekcji.</span>
            </>
          }
          intro="Przejrzysty proces od pierwszej rozmowy do odbioru. Zawsze wiesz, co dzieje się z Twoim samochodem."
        />

        <ol className="relative mt-16 grid gap-12 md:grid-cols-2 lg:mt-24 lg:grid-cols-4 lg:gap-8">
          <span
            className="hairline absolute left-0 right-0 top-[3.25rem] hidden lg:block"
            aria-hidden="true"
          />
          {PROCESS.map((step, i) => (
            <li key={step.step} className="relative">
              <Reveal delay={i * 140} className="group">
                <span className="block font-display text-[5.5rem] font-extralight leading-none text-transparent [-webkit-text-stroke:1px_var(--color-primary)] transition-colors duration-700 group-hover:text-primary sm:text-[6.5rem]">
                  {step.step}
                </span>
                <span className="mt-6 block size-2 rounded-full bg-primary shadow-gold" aria-hidden="true" />
                <h3 className="mt-6 text-2xl font-light text-foreground">{step.title}</h3>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
