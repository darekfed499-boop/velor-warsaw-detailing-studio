import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DemoBadge } from "@/components/site/DemoBadge";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { SectionLink } from "@/components/site/SectionLink";
import { SECTION_IDS } from "@/lib/site-data";

const TITLE = "Polityka prywatności — VELOR DETAILING";
const DESCRIPTION =
  "Informacje o przetwarzaniu danych osobowych w demonstracyjnym serwisie VELOR DETAILING.";

export const Route = createFileRoute("/polityka-prywatnosci")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

const SECTIONS = [
  {
    title: "1. Charakter serwisu",
    body: "Ta strona jest projektem demonstracyjnym przygotowanym na potrzeby portfolio. VELOR DETAILING jest marką fikcyjną, a wszystkie dane kontaktowe i opinie prezentowane w serwisie mają charakter przykładowy.",
  },
  {
    title: "2. Formularz kontaktowy",
    body: "Dane wpisane w formularzu kontaktowym są sprawdzane wyłącznie w Twojej przeglądarce. W wersji demonstracyjnej nie są przesyłane na żaden serwer, nie są zapisywane ani udostępniane podmiotom trzecim.",
  },
  {
    title: "3. Pliki cookies",
    body: "Serwis nie wykorzystuje plików cookies do celów marketingowych ani analitycznych. Mogą być stosowane jedynie mechanizmy techniczne niezbędne do prawidłowego wyświetlania strony.",
  },
  {
    title: "4. Linki zewnętrzne",
    body: "Ikony mediów społecznościowych prowadzą do stron głównych tych serwisów. Korzystanie z nich podlega politykom prywatności ich operatorów.",
  },
  {
    title: "5. Wdrożenie produkcyjne",
    body: "W przypadku uruchomienia serwisu dla realnej firmy niniejszy dokument należy zastąpić pełną polityką prywatności zgodną z RODO, wskazującą administratora danych, cele i podstawy prawne przetwarzania oraz prawa użytkowników.",
  },
];

function PrivacyPage() {
  return (
    <div className="grain">
      <Navbar />
      <main className="mx-auto max-w-3xl px-5 pb-28 pt-40 sm:px-8">
        <DemoBadge label="Dokument demonstracyjny" />
        <h1 className="mt-6 text-4xl font-light leading-tight text-foreground sm:text-5xl">
          Polityka prywatności
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          Poniżej wyjaśniamy, jak w tym serwisie traktowane są informacje o odwiedzających.
        </p>
        <div className="hairline mt-12" />
        <div className="mt-12 space-y-10">
          {SECTIONS.map((s) => (
            <section key={s.title}>
              <h2 className="text-xl font-light text-foreground">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
            </section>
          ))}
        </div>
        <Button asChild variant="outlineLight" size="xl" className="mt-16">
          <SectionLink section={SECTION_IDS.home}>
            <ArrowLeft />
            Wróć na stronę główną
          </SectionLink>
        </Button>
      </main>
      <Footer />
    </div>
  );
}
