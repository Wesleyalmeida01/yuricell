import { z } from "zod";

export const quoteSchema = z.object({
  name: z.string().trim().min(2, "Digite seu nome."),
  phone: z
    .string()
    .transform((phone) => phone.replace(/\D/g, ""))
    .refine(
      (phone) =>
        phone.length === 10 ||
        phone.length === 11 ||
        ((phone.length === 12 || phone.length === 13) && phone.startsWith("55")),
      "Digite um telefone com DDD válido.",
    ),
  device: z.string().trim().min(2, "Informe o aparelho."),
  message: z.string().trim().min(8, "Conte um pouco sobre o problema."),
});

export type QuoteInput = z.input<typeof quoteSchema>;
export type QuoteData = z.output<typeof quoteSchema>;

export function createQuoteMessage(data: QuoteData) {
  return `Olá, Yuri Cell! Meu nome é ${data.name}.\nAparelho: ${data.device}\nTelefone: ${data.phone}\nProblema: ${data.message}`;
}
