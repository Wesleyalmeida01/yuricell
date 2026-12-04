import { m } from "framer-motion";
import { ArrowRight, Check, ShieldCheck, Star } from "lucide-react";

import { WhatsAppIcon } from "@/components/landing/WhatsAppIcon";
import { deviceCategories, publicAssetUrl, whatsappUrl } from "@/components/landing/data";
import business from "@/data/business.json";

const heroPhoto = publicAssetUrl("servico-android-tela-1.jpeg");

export function HeroSection() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-ink text-ink-foreground">
      <div className="pointer-events-none absolute inset-0 bg-glow" />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pt-32 pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:pt-40 lg:pb-28">
        <m.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-ink-line bg-ink-foreground/5 px-4 py-1.5 text-xs font-medium text-ink-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-whatsapp opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-whatsapp" />
            </span>
            Aberto {business.openingHours.heroDisplay}
          </div>
          <h1 className="mt-7 font-display text-5xl leading-[1.02] font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Seu celular de volta.{" "}
            <span className="bg-linear-to-r from-accent to-ink-foreground bg-clip-text text-transparent">
              Sua rotina também.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
            Conserto de celulares e notebooks no José Walter, com diagnóstico claro e orçamento
            antes de qualquer reparo.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 font-semibold text-accent-foreground shadow-accent transition hover:-translate-y-0.5"
            >
              <WhatsAppIcon size={19} /> Solicitar orçamento
              <ArrowRight size={17} className="transition group-hover:translate-x-1" />
            </a>
            <a
              href="#trabalhos"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-line px-7 py-4 font-semibold text-ink-foreground transition hover:bg-ink-foreground/10"
            >
              Ver consertos realizados
            </a>
          </div>
          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-2">
              {["ML", "KA", "AS", "FM"].map((initials) => (
                <span
                  key={initials}
                  className="grid size-10 place-items-center rounded-full border-2 border-ink-foreground/25 bg-ink-foreground/10 text-xs font-bold text-ink-foreground"
                >
                  {initials}
                </span>
              ))}
            </div>
            <div>
              <div className="flex gap-0.5 text-accent">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} size={15} fill="currentColor" />
                ))}
              </div>
              <p className="mt-1 text-sm text-ink-muted">
                <b className="text-ink-foreground">
                  {business.googleRating.value.toLocaleString("pt-BR", {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  })}{" "}
                  no Google
                </b>{" "}
                · {business.googleRating.count} avaliações
              </p>
            </div>
          </div>
        </m.div>

        <m.div
          className="relative mx-auto w-full max-w-md"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="absolute -inset-6 rounded-[2.5rem] bg-accent/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-ink-line bg-ink-foreground/5 p-2 shadow-soft">
            <img
              src={heroPhoto}
              alt="Celulares com tela danificada e reparada, trabalho realizado pela Yuri Cell"
              fetchPriority="high"
              className="aspect-[4/5] w-full rounded-[1.6rem] object-cover"
            />
            <div className="absolute inset-x-5 bottom-5 flex items-center gap-3 rounded-2xl border border-ink-line bg-ink/80 p-4 backdrop-blur-md">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-whatsapp text-ink">
                <Check size={18} />
              </span>
              <span className="min-w-0">
                <b className="block text-sm">Tela trocada, aparelho novo de novo</b>
                <small className="text-xs text-ink-muted">
                  Samsung Galaxy A02s · reparo de tela
                </small>
              </span>
            </div>
          </div>
          <div className="absolute -top-4 -left-4 flex items-center gap-2 rounded-2xl bg-background px-4 py-3 text-foreground shadow-soft sm:-left-10">
            <ShieldCheck size={20} className="text-accent" />
            <span className="leading-tight">
              <b className="block text-sm">Garantia de 90 dias</b>
              <small className="text-xs text-muted-foreground">em todos os reparos</small>
            </span>
          </div>
        </m.div>
      </div>

      <div
        className="relative border-t border-ink-line bg-ink-foreground/[0.03] py-5"
        aria-label="Aparelhos atendidos"
      >
        <div className="flex w-max animate-marquee">
          {[0, 1].map((group) => (
            <div key={group} className="flex shrink-0 items-center" aria-hidden={group === 1}>
              {[...deviceCategories, ...deviceCategories].map((category, index) => (
                <span
                  key={`${category}-${index}`}
                  className="flex items-center gap-8 px-4 font-display text-xl font-semibold tracking-wide text-ink-foreground/70"
                >
                  {category}
                  <span className="text-accent">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
