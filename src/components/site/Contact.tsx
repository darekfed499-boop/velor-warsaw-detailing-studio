import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { DEMO_CONTACT, SECTION_IDS } from "@/lib/site-data";
import { ContactForm } from "./ContactForm";
import { DemoBadge } from "./DemoBadge";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const DETAILS = [
  { icon: MapPin, label: "Adres studia", value: DEMO_CONTACT.address },
  { icon: Phone, label: "Telefon", value: DEMO_CONTACT.phone, href: DEMO_CONTACT.phoneHref },
  { icon: Mail, label: "E-mail", value: DEMO_CONTACT.email, href: `mailto:${DEMO_CONTACT.email}` },
  { icon: Clock, label: "Godziny otwarcia", value: DEMO_CONTACT.hours },
];

export function Contact() {
  return (
    <section id={SECTION_IDS.contact} aria-labelledby="contact-title" className="relative py-28 sm:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        <div className="lg:col-span-5">
          <SectionHeading
            id="contact-title"
            eyebrow="Kontakt"
            title={
              <>
                Porozmawiajmy o <span className="text-primary">Twoim samochodzie.</span>
              </>
            }
            intro="Opisz swoje auto i oczekiwania. Przygotujemy propozycję zakresu prac i zaprosimy Cię na konsultację w studiu."
          />

          <Reveal delay={150} className="mt-12">
            <div className="flex items-center gap-3">
              <DemoBadge label="Dane demonstracyjne" />
            </div>
            <dl className="mt-6 divide-y divide-border border-y border-border">
              {DETAILS.map((d) => (
                <div key={d.label} className="flex items-start gap-5 py-5">
                  <d.icon className="mt-0.5 size-5 shrink-0 text-primary" strokeWidth={1.25} aria-hidden="true" />
                  <div>
                    <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                      {d.label}
                    </dt>
                    <dd className="mt-1.5 text-foreground">
                      {d.href ? (
                        <a href={d.href} className="transition-colors hover:text-primary">
                          {d.value}
                        </a>
                      ) : (
                        d.value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
              Powyższe dane kontaktowe są fikcyjne i służą wyłącznie prezentacji projektu.
            </p>
          </Reveal>
        </div>

        <Reveal delay={100} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
