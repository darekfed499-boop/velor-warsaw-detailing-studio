import { useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { useActiveSection } from "@/hooks/use-in-view";
import { NAV_ITEMS, SECTION_IDS } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { SectionLink } from "./SectionLink";

const NAV_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const active = useActiveSection(NAV_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || !onHome || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-700",
        solid
          ? "border-b border-border bg-background/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label="Główna nawigacja"
        className={cn(
          "mx-auto flex max-w-[1440px] items-center justify-between px-5 transition-all duration-700 sm:px-8 lg:px-12",
          scrolled ? "h-18" : "h-22",
        )}
      >
        <SectionLink
          section={SECTION_IDS.home}
          aria-label="VELOR DETAILING — strona główna"
          onClick={() => setOpen(false)}
          className="relative z-10"
        >
          <Logo />
        </SectionLink>

        <ul className="hidden items-center gap-10 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = onHome && active === item.id;
            return (
              <li key={item.id}>
                <SectionLink
                  section={item.id}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "group relative py-2 text-[0.78rem] font-medium tracking-[0.08em] transition-colors duration-300",
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute -bottom-0.5 left-0 h-px bg-primary transition-all duration-500",
                      isActive ? "w-full" : "w-0 group-hover:w-full",
                    )}
                    aria-hidden="true"
                  />
                </SectionLink>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <Button asChild variant="gold" size="lg" className="hidden h-11 px-6 sm:inline-flex">
            <SectionLink section={SECTION_IDS.contact}>
              Umów wizytę
              <ArrowUpRight />
            </SectionLink>
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Zamknij menu" : "Otwórz menu"}
            className="relative z-10 inline-flex size-11 items-center justify-center border border-border text-foreground transition-colors hover:border-primary hover:text-primary lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-0 -z-0 h-dvh bg-background lg:hidden"
      >
        <div className="flex h-full flex-col justify-between px-6 pb-10 pt-28">
          <ul className="space-y-2">
            {NAV_ITEMS.map((item, i) => (
              <li
                key={item.id}
                className="animate-fade-up"
                style={{ animationDelay: `${80 + i * 60}ms` }}
              >
                <SectionLink
                  section={item.id}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-5 border-b border-border py-5 font-display text-3xl font-light text-foreground transition-colors hover:text-primary [font-stretch:112%]"
                >
                  <span className="text-xs font-semibold tracking-[0.2em] text-primary">
                    0{i + 1}
                  </span>
                  {item.label}
                </SectionLink>
              </li>
            ))}
          </ul>
          <Button asChild variant="gold" size="xl" className="w-full animate-fade-up">
            <SectionLink section={SECTION_IDS.contact} onClick={() => setOpen(false)}>
              Umów wizytę
              <ArrowUpRight />
            </SectionLink>
          </Button>
        </div>
      </div>
    </header>
  );
}
