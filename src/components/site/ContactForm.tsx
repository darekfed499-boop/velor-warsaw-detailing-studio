import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { useForm, type FieldError } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { contactSchema, type ContactFormValues } from "@/lib/contact-schema";
import { SERVICE_PICK_EVENT } from "@/lib/scroll";
import { cn } from "@/lib/utils";

const fieldClass =
  "peer w-full border-0 border-b border-input bg-transparent px-0 pb-3 pt-2 text-base text-foreground placeholder:text-muted-foreground/50 transition-colors duration-300 focus:border-primary focus:outline-none focus:ring-0 aria-[invalid=true]:border-destructive";

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: FieldError | undefined;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col", className)}>
      <label
        htmlFor={id}
        className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground"
      >
        {label}
      </label>
      {children}
      <p id={`${id}-error`} role="alert" className="mt-2 min-h-4 text-xs text-destructive">
        {error?.message}
      </p>
    </div>
  );
}

const EMPTY: Partial<ContactFormValues> = {
  name: "",
  email: "",
  phone: "",
  vehicle: "",
  message: "",
};

export function ContactForm() {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: EMPTY,
    mode: "onTouched",
  });

  // Prefill the message when a visitor asks about a specific service.
  useEffect(() => {
    const onPick = (e: Event) => {
      const service = (e as CustomEvent<string>).detail;
      setSentTo(null);
      if (!getValues("message")) {
        setValue("message", `Dzień dobry, interesuje mnie usługa: ${service}. Proszę o kontakt.`);
      }
    };
    window.addEventListener(SERVICE_PICK_EVENT, onPick);
    return () => window.removeEventListener(SERVICE_PICK_EVENT, onPick);
  }, [getValues, setValue]);

  const onSubmit = async (values: ContactFormValues) => {
    // Demo only: simulate sending — no data leaves the browser.
    await new Promise((resolve) => setTimeout(resolve, 1100));
    const firstName = values.name.split(" ")[0] ?? values.name;
    setSentTo(firstName);
    reset(EMPTY);
    toast.success("Zapytanie wysłane", {
      description: "Dziękujemy! Odezwiemy się najszybciej, jak to możliwe.",
    });
  };

  if (sentTo) {
    return (
      <div
        role="status"
        className="flex min-h-[560px] flex-col items-start justify-center border border-border bg-card p-8 sm:p-12"
      >
        <span className="flex size-16 items-center justify-center rounded-full border border-primary text-primary shadow-gold">
          <Check className="size-7" strokeWidth={1.5} />
        </span>
        <h3 className="mt-8 text-3xl font-light text-foreground">Dziękujemy, {sentTo}.</h3>
        <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
          Twoje zapytanie zostało przyjęte. Nasz specjalista skontaktuje się z Tobą, aby omówić
          szczegóły i zaproponować dogodny termin konsultacji.
        </p>
        <p className="mt-3 text-xs text-muted-foreground">
          Wersja demonstracyjna — dane z formularza nie są nigdzie wysyłane ani zapisywane.
        </p>
        <Button variant="outlineLight" size="xl" className="mt-10" onClick={() => setSentTo(null)}>
          Wyślij kolejne zapytanie
        </Button>
      </div>
    );
  }

  const aria = (name: keyof ContactFormValues) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": `contact-${name}-error`,
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="border border-border bg-card p-7 sm:p-10 lg:p-12"
      aria-label="Formularz kontaktowy"
    >
      <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
        <Field id="contact-name" label="Imię i nazwisko" error={errors.name}>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder="Jan Kowalski"
            className={fieldClass}
            {...aria("name")}
            {...register("name")}
          />
        </Field>
        <Field id="contact-email" label="E-mail" error={errors.email}>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="jan@przyklad.pl"
            className={fieldClass}
            {...aria("email")}
            {...register("email")}
          />
        </Field>
        <Field id="contact-phone" label="Telefon" error={errors.phone}>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+48 600 000 000"
            className={fieldClass}
            {...aria("phone")}
            {...register("phone")}
          />
        </Field>
        <Field id="contact-vehicle" label="Samochód" error={errors.vehicle}>
          <input
            id="contact-vehicle"
            type="text"
            placeholder="Marka, model, rocznik"
            className={fieldClass}
            {...aria("vehicle")}
            {...register("vehicle")}
          />
        </Field>
        <Field id="contact-message" label="Wiadomość" error={errors.message} className="sm:col-span-2">
          <textarea
            id="contact-message"
            rows={4}
            placeholder="Opisz, czego potrzebuje Twój samochód…"
            className={cn(fieldClass, "resize-none")}
            {...aria("message")}
            {...register("message")}
          />
        </Field>
      </div>

      <div className="mt-2">
        <label htmlFor="contact-consent" className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted-foreground">
          <input
            id="contact-consent"
            type="checkbox"
            className="mt-1 size-4 shrink-0 cursor-pointer accent-primary"
            {...aria("consent")}
            {...register("consent")}
          />
          <span>
            Wyrażam zgodę na przetwarzanie moich danych w celu odpowiedzi na zapytanie, zgodnie z{" "}
            <Link to="/polityka-prywatnosci" className="text-foreground underline decoration-primary underline-offset-4 hover:text-primary">
              polityką prywatności
            </Link>
            .
          </span>
        </label>
        <p id="contact-consent-error" role="alert" className="mt-2 min-h-4 text-xs text-destructive">
          {errors.consent?.message}
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" variant="gold" size="xl" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin" />
              Wysyłanie…
            </>
          ) : (
            <>
              Wyślij zapytanie
              <ArrowUpRight />
            </>
          )}
        </Button>
        <p className="text-xs text-muted-foreground">Odpowiadamy zazwyczaj w ciągu 24 godzin.</p>
      </div>
    </form>
  );
}
