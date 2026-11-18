import interior from "@/assets/service-interior.jpg";
import correction from "@/assets/service-correction.jpg";
import ceramic from "@/assets/service-ceramic.jpg";
import ppf from "@/assets/service-ppf.jpg";
import wash from "@/assets/service-wash.jpg";
import full from "@/assets/service-full.jpg";
import wheel from "@/assets/gallery-wheel.jpg";
import front from "@/assets/gallery-front.jpg";

export const SECTION_IDS = {
  home: "start",
  about: "o-nas",
  services: "uslugi",
  gallery: "realizacje",
  why: "dlaczego-my",
  process: "proces",
  testimonials: "opinie",
  contact: "kontakt",
} as const;

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS];

export const NAV_ITEMS: { label: string; id: SectionId }[] = [
  { label: "Strona główna", id: SECTION_IDS.home },
  { label: "Usługi", id: SECTION_IDS.services },
  { label: "Realizacje", id: SECTION_IDS.gallery },
  { label: "O nas", id: SECTION_IDS.about },
  { label: "Kontakt", id: SECTION_IDS.contact },
];

export type Service = {
  slug: string;
  title: string;
  short: string;
  long: string;
  includes: string[];
  duration: string;
  image: string;
};

export const SERVICES: Service[] = [
  {
    slug: "detailing-wnetrza",
    title: "Detailing wnętrza",
    short:
      "Głębokie czyszczenie i pielęgnacja skóry, alcantary oraz tworzyw. Przywracamy wnętrzu świeżość i fabryczną elegancję.",
    long: "Każdy materiał wymaga innego podejścia. Czyścimy delikatnymi pędzlami, parą i dedykowanymi preparatami, a następnie odżywiamy i zabezpieczamy powierzchnie, aby wnętrze wyglądało i pachniało jak w dniu odbioru z salonu.",
    includes: [
      "Odkurzanie i czyszczenie parowe",
      "Pranie tapicerki i dywaników",
      "Czyszczenie i impregnacja skóry",
      "Ozonowanie i neutralizacja zapachów",
    ],
    duration: "1 dzień",
    image: interior,
  },
  {
    slug: "korekta-lakieru",
    title: "Korekta lakieru",
    short:
      "Wieloetapowe polerowanie maszynowe usuwające rysy, hologramy i zmatowienia. Lakier odzyskuje głębię i lustrzany połysk.",
    long: "Przed rozpoczęciem pracy mierzymy grubość powłoki lakierniczej na każdym elemencie. Dzięki temu dobieramy pady i pasty tak, by usunąć jak najwięcej defektów przy zachowaniu maksymalnego bezpieczeństwa lakieru.",
    includes: [
      "Pomiar grubości lakieru",
      "Dekontaminacja chemiczna i mechaniczna",
      "Polerowanie jedno- lub wieloetapowe",
      "Inspekcja w świetle studyjnym",
    ],
    duration: "2–4 dni",
    image: correction,
  },
  {
    slug: "powloka-ceramiczna",
    title: "Powłoka ceramiczna",
    short:
      "Twarda, hydrofobowa warstwa ochronna, która chroni lakier przed czynnikami zewnętrznymi i podkreśla jego kolor na lata.",
    long: "Powłoka tworzy z lakierem trwałe wiązanie, które ułatwia mycie, ogranicza przywieranie zabrudzeń i chroni przed promieniowaniem UV. Aplikujemy ją w kontrolowanych warunkach, z odpowiednim czasem utwardzania.",
    includes: [
      "Przygotowanie i odtłuszczenie lakieru",
      "Aplikacja powłoki warstwowej",
      "Zabezpieczenie felg i szyb",
      "Utwardzanie w kontrolowanych warunkach",
    ],
    duration: "2–3 dni",
    image: ceramic,
  },
  {
    slug: "folia-ppf",
    title: "Folia ochronna PPF",
    short:
      "Niewidoczna, samoregenerująca się folia chroniąca przed odpryskami, zarysowaniami i uszkodzeniami mechanicznymi.",
    long: "Folia PPF to najskuteczniejsza ochrona lakieru przed odpryskami kamieni i drobnymi zarysowaniami. Precyzyjnie dopasowujemy ją do kształtu nadwozia, z zawijaniem krawędzi tam, gdzie to możliwe.",
    includes: [
      "Ochrona wybranych elementów lub całego auta",
      "Wariant błyszczący lub satynowy",
      "Precyzyjne dopasowanie krawędzi",
      "Kontrola jakości po aplikacji",
    ],
    duration: "3–5 dni",
    image: ppf,
  },
  {
    slug: "mycie-detailingowe",
    title: "Mycie detailingowe",
    short:
      "Bezpieczne, ręczne mycie z aktywną pianą, dekontaminacją i precyzyjnym osuszaniem — bez ryzyka mikrorys.",
    long: "To znacznie więcej niż zwykłe mycie. Stosujemy metodę dwóch wiader, pH-neutralne szampony i miękkie rękawice, a auto osuszamy filtrowanym powietrzem i ręcznikami z mikrofibry najwyższej gęstości.",
    includes: [
      "Mycie wstępne aktywną pianą",
      "Mycie ręczne metodą dwóch wiader",
      "Czyszczenie felg i nadkoli",
      "Osuszanie i szybkie zabezpieczenie",
    ],
    duration: "3–5 godzin",
    image: wash,
  },
  {
    slug: "kompleksowy-detailing",
    title: "Kompleksowy detailing",
    short:
      "Pełny program pielęgnacji wnętrza i nadwozia — od dekontaminacji, przez korektę, po długotrwałe zabezpieczenie.",
    long: "Program dla tych, którzy chcą przywrócić samochodowi stan bliski perfekcji. Łączymy wszystkie etapy pielęgnacji w jeden spójny proces, zaplanowany indywidualnie dla Twojego auta.",
    includes: [
      "Detailing wnętrza i nadwozia",
      "Korekta lakieru",
      "Powłoka ceramiczna",
      "Dokumentacja zdjęciowa prac",
    ],
    duration: "4–7 dni",
    image: full,
  },
];

export type GalleryItem = {
  image: string;
  title: string;
  tag: string;
  layout: string;
};

export const GALLERY: GalleryItem[] = [
  {
    image: front,
    title: "Korekta lakieru i powłoka ceramiczna",
    tag: "Supersamochód",
    layout: "col-span-2 md:col-span-8 row-span-2",
  },
  {
    image: wheel,
    title: "Felgi i zaciski — czyszczenie i zabezpieczenie",
    tag: "Detal",
    layout: "col-span-1 md:col-span-4 row-span-2",
  },
  {
    image: full,
    title: "Kompleksowy detailing",
    tag: "Grand Tourer",
    layout: "col-span-1 md:col-span-4 row-span-2",
  },
  {
    image: ppf,
    title: "Folia ochronna PPF — pełny przód",
    tag: "Coupé",
    layout: "col-span-1 md:col-span-4 row-span-2",
  },
  {
    image: ceramic,
    title: "Efekt hydrofobowy powłoki",
    tag: "Ochrona",
    layout: "col-span-1 md:col-span-4 row-span-2",
  },
];

export const FEATURES = [
  {
    title: "Indywidualne podejście",
    text: "Każde auto zaczynamy od oględzin i rozmowy. Plan prac tworzymy pod stan samochodu i Twoje oczekiwania — nigdy z gotowego szablonu.",
  },
  {
    title: "Najwyższa jakość produktów",
    text: "Korzystamy wyłącznie z profesjonalnych preparatów i powłok klasy premium, bezpiecznych dla lakieru, skóry i delikatnych wykończeń.",
  },
  {
    title: "Precyzja wykonania",
    text: "Pracujemy w oświetlonym studio, z pomiarem lakieru i kontrolą każdego etapu. Detal, którego nie widać, sprawdzamy dwa razy.",
  },
  {
    title: "Profesjonalny zespół",
    text: "Nasi specjaliści stale doskonalą techniki pracy. Łączy ich pasja do motoryzacji i szacunek do każdego powierzonego auta.",
  },
] as const;

export const PROCESS = [
  {
    step: "01",
    title: "Kontakt",
    text: "Wyślij zapytanie przez formularz lub zadzwoń. Odpowiadamy szybko i umawiamy dogodny termin oględzin.",
  },
  {
    step: "02",
    title: "Konsultacja",
    text: "Oceniamy stan auta, mierzymy lakier i proponujemy zakres prac wraz z przejrzystą wyceną.",
  },
  {
    step: "03",
    title: "Realizacja",
    text: "Twoje auto trafia do zamkniętego studia. Informujemy o postępach i dokumentujemy każdy etap.",
  },
  {
    step: "04",
    title: "Odbiór samochodu",
    text: "Prezentujemy efekt w świetle studyjnym i przekazujemy zalecenia dotyczące dalszej pielęgnacji.",
  },
] as const;

/** Fictional demo content — not real customer reviews. */
export const DEMO_TESTIMONIALS = [
  {
    quote:
      "Lakier wygląda lepiej niż w dniu odbioru z salonu. Doceniam, że przed rozpoczęciem prac dokładnie omówiono ze mną każdy etap.",
    name: "Adam Przykładowy",
    car: "Coupé sportowe",
  },
  {
    quote:
      "Wnętrze odzyskało zapach i wygląd nowego auta. Pełen profesjonalizm i kultura obsługi od pierwszego kontaktu.",
    name: "Ewa Testowa",
    car: "SUV premium",
  },
  {
    quote:
      "Folia PPF jest praktycznie niewidoczna, a krawędzie dopracowane perfekcyjnie. Widać, że detale naprawdę mają tu znaczenie.",
    name: "Jan Demonstracyjny",
    car: "Grand Tourer",
  },
] as const;

/** Placeholder contact details — demonstration data only. */
export const DEMO_CONTACT = {
  address: "ul. Przykładowa 00, 00-000 Warszawa",
  phone: "+48 000 000 000",
  phoneHref: "tel:+48000000000",
  email: "kontakt@velor-demo.example",
  hours: "Pn–Pt 8:00–18:00 · Sob 9:00–14:00",
} as const;
