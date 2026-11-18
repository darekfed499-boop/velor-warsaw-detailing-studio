import { Gem, ScanEye, UserRoundCheck } from "lucide-react";

import aboutImage from "@/assets/about-craft.jpg";
import { SECTION_IDS } from "@/lib/site-data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const PILLARS = [
  {
    icon: UserRoundCheck,
    title: "Doświadczeni specjaliści",
    text: "Zespół, który zna specyfikę aut klasy premium i wie, jak obchodzić się z delikatnymi materiałami.",
  },
  {
    icon: Gem,
    title: "Materiały premium",
    text: "Profesjonalne preparaty, powłoki i folie od uznanych producentów branży detailingowej.",
  },
  {
    icon: ScanEye,
    title: "Indywidualny plan",
    text: "Zakres prac dobieramy po oględzinach — dokładnie do potrzeb Twojego samochodu.",
  },
];

export function About() {
  return (
    <section
      id={SECTION_IDS.about}
      aria-labelledby="about-title"
      className="relative py-28 sm:py-36"
    >
      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        <Reveal className="relative lg:col-span-5">
          <div className="relative overflow-hidden shadow-deep">
            <img
              src={aboutImage}
              alt="Specjalista w rękawiczkach poleruje lakier luksusowego samochodu mikrofibrą"
              width={1200}
              height={1504}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover transition-transform duration-[2s] ease-out hover:scale-105"
            />
          </div>
          <div className="absolute -bottom-8 right-0 max-w-[15rem] border border-border bg-card p-6 sm:-right-6 lg:-right-10">
            <p className="font-display text-4xl font-light text-primary">1:1</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Jeden samochód, jeden dedykowany zespół — przez cały czas realizacji.
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col justify-center lg:col-span-6 lg:col-start-7">
          <SectionHeading
            id="about-title"
            eyebrow="O nas"
            title={
              <>
                Twoje auto.
                <br />
                <span className="text-primary">Nasza perfekcja.</span>
              </>
            }
          />
          <Reveal delay={120} className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              VELOR DETAILING to warszawskie studio stworzone z pasji do motoryzacji i szacunku dla
              rzemiosła. Każdy samochód traktujemy jak wyjątkowy projekt — z cierpliwością, precyzją i
              uwagą poświęconą detalom, których większość nie dostrzega, a Ty poczujesz od pierwszego
              spojrzenia.
            </p>
            <p>
              Pracujemy wyłącznie na sprawdzonych preparatach klasy premium i profesjonalnym sprzęcie.
              Nasi specjaliści dobierają każdy etap pielęgnacji do stanu lakieru, rodzaju materiałów i
              Twoich oczekiwań — bez gotowych pakietów i bez kompromisów.
            </p>
          </Reveal>

          <ul className="mt-14 grid gap-8 border-t border-border pt-10 sm:grid-cols-3">
            {PILLARS.map((pillar, i) => (
              <li key={pillar.title}>
                <Reveal delay={200 + i * 100}>
                  <pillar.icon className="size-6 text-primary" strokeWidth={1.25} aria-hidden="true" />
                  <h3 className="mt-5 text-base font-medium text-foreground">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{pillar.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
