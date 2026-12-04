import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Check, ShieldCheck, ArrowRight } from "lucide-react";

import { WhatsAppIcon } from "@/components/landing/WhatsAppIcon";
import {
  createQuoteMessage,
  quoteSchema,
  type QuoteData,
  type QuoteInput,
} from "@/components/landing/quote";
import { whatsappUrl } from "@/components/landing/data";

const inputClass =
  "mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-hidden transition focus:border-accent focus:ring-4 focus:ring-accent/15 aria-[invalid=true]:border-destructive";

export function QuoteForm() {
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteInput, unknown, QuoteData>({ resolver: zodResolver(quoteSchema) });

  const onSubmit = (data: QuoteData) => {
    setSubmitError("");
    const windowRef = window.open(whatsappUrl(createQuoteMessage(data)), "_blank");
    if (!windowRef) {
      setSubmitError(
        "Não foi possível abrir o WhatsApp. Permita pop-ups ou use o botão de WhatsApp do site.",
      );
      return;
    }

    windowRef.opener = null;
    setSent(true);
    reset();
  };

  return (
    <div className="rounded-3xl bg-card p-7 text-card-foreground shadow-soft sm:p-9">
      {sent ? (
        <div role="status" aria-live="polite" className="py-10 text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-whatsapp/15 text-whatsapp">
            <Check size={28} />
          </span>
          <h3 className="mt-6 font-display text-2xl font-bold">Pedido recebido.</h3>
          <p className="mx-auto mt-3 max-w-sm text-muted-foreground">
            A conversa foi aberta no WhatsApp da Yuri Cell para a equipe continuar o atendimento.
          </p>
          <button
            onClick={() => setSent(false)}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-accent-foreground"
          >
            Enviar outro pedido <ArrowRight size={16} />
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          <div>
            <h3 className="font-display text-2xl font-bold">Solicitar orçamento online</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Quanto mais detalhes, melhor conseguimos ajudar.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-semibold">
              Seu nome
              <input
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "quote-name-error" : undefined}
                {...register("name")}
                placeholder="Como podemos chamar você?"
                className={inputClass}
              />
              {errors.name && (
                <small id="quote-name-error" className="mt-1.5 block text-destructive">
                  {errors.name.message}
                </small>
              )}
            </label>
            <label className="block text-sm font-semibold">
              WhatsApp / telefone
              <input
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "quote-phone-error" : undefined}
                {...register("phone")}
                placeholder="(85) 90000-0000"
                className={inputClass}
              />
              {errors.phone && (
                <small id="quote-phone-error" className="mt-1.5 block text-destructive">
                  {errors.phone.message}
                </small>
              )}
            </label>
          </div>
          <label className="block text-sm font-semibold">
            Qual aparelho?
            <input
              autoComplete="off"
              aria-invalid={Boolean(errors.device)}
              aria-describedby={errors.device ? "quote-device-error" : undefined}
              {...register("device")}
              placeholder="Ex.: iPhone 13, Galaxy S22..."
              className={inputClass}
            />
            {errors.device && (
              <small id="quote-device-error" className="mt-1.5 block text-destructive">
                {errors.device.message}
              </small>
            )}
          </label>
          <label className="block text-sm font-semibold">
            Conte um pouco sobre o problema
            <textarea
              rows={4}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "quote-message-error" : undefined}
              {...register("message")}
              placeholder="Descreva o que aconteceu com o seu aparelho..."
              className={`${inputClass} resize-none`}
            />
            {errors.message && (
              <small id="quote-message-error" className="mt-1.5 block text-destructive">
                {errors.message.message}
              </small>
            )}
          </label>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 font-semibold text-accent-foreground shadow-accent transition hover:-translate-y-0.5 disabled:opacity-60"
          >
            <WhatsAppIcon size={18} /> Enviar pedido de orçamento
          </button>
          {submitError && (
            <p role="alert" className="text-sm text-destructive">
              {submitError}
            </p>
          )}
          <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck size={13} /> Seus dados serão usados apenas para o atendimento.
          </p>
        </form>
      )}
    </div>
  );
}
