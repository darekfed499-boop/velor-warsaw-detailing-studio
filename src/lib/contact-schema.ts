import { z } from "zod";

const PHONE_PATTERN = /^\+?[0-9\s()-]{9,20}$/;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Podaj imię i nazwisko (min. 2 znaki)." })
    .max(100, { message: "Imię i nazwisko może mieć maks. 100 znaków." }),
  email: z
    .string()
    .trim()
    .min(1, { message: "Podaj adres e-mail." })
    .email({ message: "Podaj poprawny adres e-mail." })
    .max(255, { message: "Adres e-mail jest zbyt długi." }),
  phone: z
    .string()
    .trim()
    .regex(PHONE_PATTERN, { message: "Podaj poprawny numer telefonu (min. 9 cyfr)." })
    .refine((v) => v.replace(/\D/g, "").length >= 9, {
      message: "Podaj poprawny numer telefonu (min. 9 cyfr).",
    }),
  vehicle: z
    .string()
    .trim()
    .min(2, { message: "Podaj markę i model samochodu." })
    .max(100, { message: "Opis pojazdu może mieć maks. 100 znaków." }),
  message: z
    .string()
    .trim()
    .min(10, { message: "Wiadomość powinna mieć co najmniej 10 znaków." })
    .max(1000, { message: "Wiadomość może mieć maks. 1000 znaków." }),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Zgoda jest wymagana, aby wysłać zapytanie." }),
  }),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
