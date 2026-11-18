import { ArrowRight } from "lucide-react";

import heroImage from "@/assets/hero-studio.jpg";
import { Button } from "@/components/ui/button";
import { SECTION_IDS } from "@/lib/site-data";
import { SectionLink } from "./SectionLink";

const HIGHLIGHTS = ["Korekta lakieru", "Powłoki ceramiczne", "Folie PPF"];

export function Hero() {
  return (
    <section
      id={SECTION_IDS.home}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <img
          src={heroImage}
          alt="Czarne luksusowe coupé w profesjonalnym studiu detailingu z liniowym oświetleniem LED"
          width={1920}
          height={1088}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full animate-hero-zoom object-cover object-[60%_center]"
        />
        <div className="absolute inset-0 bg-hero-fade" />
        <div className="absolute inset-0 bg-side-fade" />
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-5 pb-36 pt-40 sm:px-8 sm:pb-32 lg:px-12">
        <div className="max-w-4xl">
          <p className="eyebrow flex animate-fade-up items-center gap-4 [animation-delay:200ms]">
            <span className="h-px w-10 bg-primary" aria-hidden="true" />
            Studio detailingu · Warszawa
          </p>
          <h1
            id="hero-title"
            className="mt-8 animate-fade-up text-balance text-[2.75rem] font-light leading-[0.98] text-foreground [animation-delay:350ms] sm:text-6xl lg:text-[5.5rem]"
          >
            Perfekcja zaczyna się <span className="text-gold-gradient font-normal">od&nbsp;detali.</span>
          </h1>
          <p className="mt-8 max-w-xl animate-fade-up text-pretty text-base leading-relaxed text-muted-foreground [animation-delay:500ms] sm:text-lg">
            Kompleksowa pielęgnacja samochodów dla tych, którzy oczekują więcej.
          </p>
          <div className="mt-11 flex animate-fade-up flex-col gap-4 [animation-delay:650ms] sm:flex-row">
            <Button asChild variant="gold" size="xl">
              <SectionLink section={SECTION_IDS.services}>
                Poznaj nasze usługi
                <ArrowRight />
              </SectionLink>
            </Button>
            <Button asChild variant="outlineLight" size="xl">
              <SectionLink section={SECTION_IDS.contact}>Umów wizytę</SectionLink>
            </Button>
          </div>
        </div>

        <ul className="mt-16 hidden animate-fade-up gap-10 border-t border-border pt-6 [animation-delay:800ms] md:flex">
          {HIGHLIGHTS.map((item, i) => (
            <li key={item} className="flex items-center gap-3 text-xs tracking-[0.18em] text-muted-foreground uppercase">
              <span className="font-display text-primary">0{i + 1}</span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <SectionLink
        section={SECTION_IDS.about}
        aria-label="Przewiń do sekcji O nas"
        className="group absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 md:left-auto md:right-12 md:translate-x-0"
      >
        <span className="text-[0.6rem] font-semibold uppercase tracking-[0.4em] text-muted-foreground transition-colors group-hover:text-primary">
          Przewiń
        </span>
        <span className="relative block h-10 w-px sm:h-14 overflow-hidden bg-foreground/15">
          <span className="absolute inset-0 block animate-scroll-line bg-primary" />
        </span>
      </SectionLink>
    </section>
  );
}
