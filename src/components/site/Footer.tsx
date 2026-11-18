import { Link } from "@tanstack/react-router";
import { ArrowUp, Facebook, Instagram, Youtube } from "lucide-react";

import { DEMO_CONTACT, NAV_ITEMS, SECTION_IDS, SERVICES } from "@/lib/site-data";
import { DemoBadge } from "./DemoBadge";
import { Logo } from "./Logo";
import { SectionLink } from "./SectionLink";

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/", icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/", icon: Facebook },
  { label: "YouTube", href: "https://www.youtube.com/", icon: Youtube },
];

const headingClass = "text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-primary";
const linkClass = "text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground";

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-background">
      <div className="mx-auto max-w-[1440px] px-5 pt-20 sm:px-8 lg:px-12">
        <div className="grid gap-14 pb-16 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-7 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Luksusowy detailing samochodów w Warszawie. Precyzja, materiały premium i indywidualne
              podejście do każdego auta.
            </p>
            <ul className="mt-8 flex gap-3">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} (otwiera się w nowej karcie)`}
                    className="flex size-11 items-center justify-center border border-border text-muted-foreground transition-all duration-500 hover:-translate-y-0.5 hover:border-primary hover:text-primary"
                  >
                    <s.icon className="size-4" strokeWidth={1.5} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Nawigacja w stopce" className="lg:col-span-2">
            <h2 className={headingClass}>Menu</h2>
            <ul className="mt-6 space-y-3.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <SectionLink section={item.id} className={linkClass}>
                    {item.label}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className={headingClass}>Usługi</h2>
            <ul className="mt-6 space-y-3.5">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <SectionLink section={SECTION_IDS.services} className={linkClass}>
                    {s.title}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="flex items-center gap-3">
              <h2 className={headingClass}>Kontakt</h2>
              <DemoBadge />
            </div>
            <address className="mt-6 space-y-3.5 not-italic">
              <p className="text-sm text-muted-foreground">{DEMO_CONTACT.address}</p>
              <p>
                <a href={DEMO_CONTACT.phoneHref} className={linkClass}>
                  {DEMO_CONTACT.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${DEMO_CONTACT.email}`} className={linkClass}>
                  {DEMO_CONTACT.email}
                </a>
              </p>
              <p className="text-sm text-muted-foreground">{DEMO_CONTACT.hours}</p>
            </address>
          </div>
        </div>

        <div className="hairline" />

        <div className="flex flex-col gap-5 py-8 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} VELOR DETAILING. Projekt demonstracyjny — marka fikcyjna.
          </p>
          <div className="flex items-center gap-8">
            <Link to="/polityka-prywatnosci" className="transition-colors hover:text-primary">
              Polityka prywatności
            </Link>
            <SectionLink
              section={SECTION_IDS.home}
              className="group inline-flex items-center gap-2 uppercase tracking-[0.2em] transition-colors hover:text-primary"
            >
              Do góry
              <ArrowUp className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </SectionLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
