import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, domAnimation, LazyMotion, m, useReducedMotion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Instagram,
  MapPin,
  Phone,
  Quote,
  ShieldCheck,
  Star,
  Store,
  Wrench,
  Menu,
  X,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/landing/WhatsAppIcon";
import {
  GOOGLE_MAPS_URL,
  INSTAGRAM_URL,
  benefits,
  deviceCategories,
  faqs,
  servicePhotos,
  services,
  testimonials,
  whatsappUrl,
} from "@/components/landing/data";
const logoDark = { url: "/yuricell-symbol-dark.png" };
const heroPhoto = { url: "/servico-android-tela-1.jpeg" };

const quoteSchema = z.object({
  name: z.string().trim().min(2, "Digite seu nome."),
  phone: z
    .string()
    .transform((p) => p.replace(/\D/g, ""))
    .refine(
      (p) =>
        p.length === 10 ||
        p.length === 11 ||
        ((p.length === 12 || p.length === 13) && p.startsWith("55")),
      "Digite um telefone com DDD válido.",
    ),
  device: z.string().trim().min(2, "Informe o aparelho."),
  message: z.string().trim().min(8, "Conte um pouco sobre o problema."),
});
type QuoteIn = z.input<typeof quoteSchema>;
type QuoteOut = z.output<typeof quoteSchema>;

const nav = [
  { id: "servicos", label: "Serviços" },
  { id: "trabalhos", label: "Trabalhos" },
  { id: "diferenciais", label: "Por que nós" },
  { id: "depoimentos", label: "Avaliações" },
  { id: "duvidas", label: "Dúvidas" },
];

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-accent uppercase">
      <span className="h-px w-8 bg-accent" />
      {children}
    </div>
  );
}

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <m.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </m.div>
  );
}

function useAutoAdvance(length: number) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [interactionActive, setInteractionActive] = useState(false);
  const active = !interactionActive && !reduce;
  useEffect(() => {
    if (!active) return undefined;
    const t = window.setInterval(() => setIndex((i) => (i + 1) % length), 4500);
    return () => window.clearInterval(t);
  }, [active, length]);
  return {
    index,
    setIndex,
    next: () => setIndex((i) => (i + 1) % length),
    prev: () => setIndex((i) => (i - 1 + length) % length),
    bind: {
      onMouseEnter: () => setInteractionActive(true),
      onMouseLeave: () => setInteractionActive(false),
      onFocus: () => setInteractionActive(true),
      onBlur: () => setInteractionActive(false),
    },
  };
}

export default function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const photos = useAutoAdvance(servicePhotos.length);
  const reviews = useAutoAdvance(testimonials.length);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteIn, unknown, QuoteOut>({ resolver: zodResolver(quoteSchema) });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onSubmit = (data: QuoteOut) => {
    const message = `Olá, Yuri Cell! Meu nome é ${data.name}.\nAparelho: ${data.device}\nTelefone: ${data.phone}\nProblema: ${data.message}`;
    setSubmitError("");
    const w = window.open(whatsappUrl(message), "_blank");
    if (!w) {
      setSubmitError(
        "Não foi possível abrir o WhatsApp. Permita pop-ups ou use o botão de WhatsApp do site.",
      );
      return;
    }
    w.opener = null;
    setSent(true);
    reset();
  };

  const photo = servicePhotos[photos.index] ?? servicePhotos[0]!;
  const review = testimonials[reviews.index] ?? testimonials[0]!;
  const inputCls =
    "mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-hidden transition focus:border-accent focus:ring-4 focus:ring-accent/15 aria-[invalid=true]:border-destructive";

  return (
    <LazyMotion features={domAnimation}>
      <div className="min-h-screen bg-background font-sans text-foreground antialiased">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-foreground"
        >
          Pular para o conteúdo
        </a>

        {/* Header */}
        <header
          className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${scrolled || menuOpen ? "border-b border-border bg-background/85 backdrop-blur-xl" : "bg-transparent"}`}
        >
          <div className="mx-auto flex h-18 max-w-7xl items-center gap-4 px-5 py-3 lg:px-8">
            <a
              href="#inicio"
              className="flex min-w-0 items-center gap-3"
              aria-label="Yuri Cell, voltar ao início"
            >
              <span
                className={`grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl ${scrolled || menuOpen ? "bg-secondary" : "bg-ink-foreground/10"}`}
              >
                <img src={logoDark.url} alt="" className="size-9 object-contain" />
              </span>
              <span
                className={`min-w-0 leading-tight ${scrolled || menuOpen ? "text-foreground" : "text-ink-foreground"}`}
              >
                <span className="block font-display text-lg font-bold tracking-tight">
                  Yuri<span className="text-accent">Cell</span>
                </span>
                <span className="block text-[11px] tracking-widest uppercase opacity-70">
                  assistência técnica
                </span>
              </span>
            </a>
            <nav className="ml-auto hidden items-center gap-1 lg:flex">
              {nav.map((n) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${scrolled ? "text-muted-foreground hover:bg-secondary hover:text-foreground" : "text-ink-foreground/80 hover:bg-ink-foreground/10 hover:text-ink-foreground"}`}
                >
                  {n.label}
                </a>
              ))}
            </nav>
            <div className="ml-auto flex items-center gap-2 lg:ml-2">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noreferrer"
                className="hidden items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-accent transition hover:-translate-y-0.5 sm:inline-flex"
              >
                <WhatsAppIcon size={16} /> Pedir orçamento
              </a>
              <button
                onClick={() => setMenuOpen((v) => !v)}
                aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
                aria-expanded={menuOpen}
                className={`grid size-10 place-items-center rounded-full border lg:hidden ${scrolled || menuOpen ? "border-border text-foreground" : "border-ink-line text-ink-foreground"}`}
              >
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
          {menuOpen && (
            <nav className="border-t border-border bg-background px-5 py-4 lg:hidden">
              {nav.map((n) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-3 py-3 font-medium hover:bg-secondary"
                >
                  {n.label}
                </a>
              ))}
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noreferrer"
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 font-semibold text-accent-foreground"
              >
                <WhatsAppIcon size={16} /> Pedir orçamento
              </a>
            </nav>
          )}
        </header>

        <main id="conteudo">
          {/* Hero */}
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
                  Aberto de segunda a sexta · 08h às 18h
                </div>
                <h1 className="mt-7 font-display text-5xl leading-[1.02] font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
                  Seu celular de volta.{" "}
                  <span className="bg-linear-to-r from-accent to-ink-foreground bg-clip-text text-transparent">
                    Sua rotina também.
                  </span>
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
                  Conserto de celulares e notebooks no José Walter, com diagnóstico claro e
                  orçamento antes de qualquer reparo.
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
                    {["ML", "KA", "AS", "FM"].map((i) => (
                      <span
                        key={i}
                        className="grid size-10 place-items-center rounded-full border-2 border-ink-foreground/25 bg-ink-foreground/10 text-xs font-bold text-ink-foreground"
                      >
                        {i}
                      </span>
                    ))}
                  </div>
                  <div>
                    <div className="flex gap-0.5 text-accent">
                      {[0, 1, 2, 3, 4].map((s) => (
                        <Star key={s} size={15} fill="currentColor" />
                      ))}
                    </div>
                    <p className="mt-1 text-sm text-ink-muted">
                      <b className="text-ink-foreground">4,7 no Google</b> · 7 avaliações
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
                    src={heroPhoto.url}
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

            {/* Marquee */}
            <div
              className="relative border-t border-ink-line bg-ink-foreground/[0.03] py-5"
              aria-label="Aparelhos atendidos"
            >
              <div className="flex w-max animate-marquee">
                {[0, 1].map((g) => (
                  <div key={g} className="flex shrink-0 items-center" aria-hidden={g === 1}>
                    {[...deviceCategories, ...deviceCategories].map((c, i) => (
                      <span
                        key={`${c}-${i}`}
                        className="flex items-center gap-8 px-4 font-display text-xl font-semibold tracking-wide text-ink-foreground/70"
                      >
                        {c}
                        <span className="text-accent">✦</span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Serviços */}
          <section id="servicos" className="scroll-mt-20 py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
                <div>
                  <Eyebrow>O que a gente faz</Eyebrow>
                  <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                    Seu problema tem solução<span className="text-accent">.</span>
                  </h2>
                </div>
                <p className="max-w-lg text-lg text-muted-foreground lg:justify-self-end">
                  Do reparo mais simples ao diagnóstico avançado, nossa bancada está pronta para
                  cuidar do seu aparelho.
                </p>
              </Reveal>
              <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {services.map((s, i) => (
                  <Reveal
                    key={s.title}
                    delay={(i % 4) * 0.06}
                    className={i === 0 ? "sm:col-span-2 lg:row-span-2" : ""}
                  >
                    <a
                      href="#orcamento"
                      className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border p-7 transition duration-300 hover:-translate-y-1 hover:shadow-soft ${i === 0 ? "border-transparent bg-[#3d0a50] text-white" : "border-border bg-card hover:border-accent/40"}`}
                    >
                      {i === 0 && (
                        <div className="pointer-events-none absolute -right-20 -bottom-20 size-72 rounded-full bg-accent/40 blur-3xl" />
                      )}
                      <div className="relative flex items-start justify-between">
                        <span
                          className={`grid size-12 place-items-center rounded-2xl ${i === 0 ? "bg-primary-foreground/15" : "bg-secondary text-primary"}`}
                        >
                          <s.icon size={22} />
                        </span>
                        <span
                          className={`rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide uppercase ${i === 0 ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"}`}
                        >
                          {s.tag}
                        </span>
                      </div>
                      <h3
                        className={`relative mt-auto pt-10 font-display font-bold tracking-tight ${i === 0 ? "text-4xl lg:text-5xl" : "text-xl"}`}
                      >
                        {s.title}
                      </h3>
                      <p
                        className={`relative mt-3 text-sm leading-relaxed ${i === 0 ? "max-w-sm text-base text-white/80" : "text-muted-foreground"}`}
                      >
                        {s.text}
                      </p>
                      <span
                        className={`relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold ${i === 0 ? "text-accent" : "text-primary"}`}
                      >
                        Quero esse serviço{" "}
                        <ArrowUpRight
                          size={16}
                          className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </span>
                    </a>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Como funciona */}
          <section id="como-funciona" className="bg-secondary/60 py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <Reveal className="max-w-2xl">
                <Eyebrow>Simples e transparente</Eyebrow>
                <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                  Do primeiro oi ao aparelho pronto<span className="text-accent">.</span>
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Você acompanha cada etapa e decide com tranquilidade. Nada é feito sem a sua
                  aprovação.
                </p>
              </Reveal>
              <div className="relative mt-14 grid gap-6 md:grid-cols-3">
                <div className="absolute top-10 right-[16%] left-[16%] hidden h-px border-t-2 border-dashed border-accent/40 md:block" />
                {[
                  {
                    icon: <WhatsAppIcon size={22} />,
                    t: "Conte o que aconteceu",
                    d: "Chame a equipe no WhatsApp e explique o problema do seu aparelho.",
                  },
                  {
                    icon: <Wrench size={22} />,
                    t: "Receba o diagnóstico",
                    d: "Avaliamos o aparelho e explicamos o serviço, o prazo e o orçamento.",
                  },
                  {
                    icon: <Check size={22} />,
                    t: "Você aprova. A gente resolve.",
                    d: "Só começamos após sua autorização. O reparo tem garantia de até 90 dias.",
                  },
                ].map((step, i) => (
                  <Reveal key={step.t} delay={i * 0.1} className="relative text-center">
                    <div className="relative mx-auto grid size-20 place-items-center rounded-full border-4 border-background bg-primary text-primary-foreground shadow-soft">
                      {step.icon}
                      <span className="absolute -top-1 -right-1 grid size-7 place-items-center rounded-full bg-accent font-display text-xs font-bold text-accent-foreground">
                        {i + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-xl font-bold">{step.t}</h3>
                    <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                      {step.d}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Trabalhos */}
          <section id="trabalhos" className="scroll-mt-20 py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
                <div>
                  <Eyebrow>Serviços realizados</Eyebrow>
                  <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                    Um pouco do nosso trabalho<span className="text-accent">.</span>
                  </h2>
                </div>
                <p className="max-w-lg text-lg text-muted-foreground lg:justify-self-end">
                  Confira alguns aparelhos que passaram pela nossa bancada.
                </p>
              </Reveal>
              <Reveal className="mt-14">
                <div
                  {...photos.bind}
                  role="region"
                  aria-roledescription="carrossel"
                  aria-label="Serviços realizados"
                  className="grid overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft md:grid-cols-[0.85fr_1.15fr]"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-muted md:aspect-auto md:min-h-[560px]">
                    <AnimatePresence initial={false}>
                      <m.img
                        key={photo.image}
                        src={photo.image}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 size-full object-cover"
                        initial={{ opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6 }}
                      />
                    </AnimatePresence>
                  </div>
                  <div className="flex flex-col justify-between gap-10 p-8 lg:p-14">
                    <div>
                      <span className="font-display text-sm font-semibold text-muted-foreground">
                        {String(photos.index + 1).padStart(2, "0")} /{" "}
                        {String(servicePhotos.length).padStart(2, "0")}
                      </span>
                      <AnimatePresence mode="wait" initial={false}>
                        <m.div
                          key={photo.image}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.3 }}
                        >
                          <h3 className="mt-6 font-display text-4xl font-bold tracking-tight lg:text-5xl">
                            {photo.title}
                          </h3>
                          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground">
                            <Wrench size={15} /> {photo.service}
                          </div>
                        </m.div>
                      </AnimatePresence>
                    </div>
                    <div className="grid grid-cols-4 gap-3">
                      {servicePhotos.map((p, i) => (
                        <button
                          key={p.image}
                          onClick={() => photos.setIndex(i)}
                          aria-label={`Ver foto ${i + 1}: ${p.title}`}
                          aria-current={i === photos.index ? "true" : undefined}
                          className={`overflow-hidden rounded-xl border-2 transition ${i === photos.index ? "border-accent" : "border-transparent opacity-60 hover:opacity-100"}`}
                        >
                          <img
                            src={p.image}
                            alt=""
                            loading="lazy"
                            className="aspect-square w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={photos.prev}
                        aria-label="Foto anterior"
                        className="grid size-11 place-items-center rounded-full border border-border hover:bg-secondary"
                      >
                        <ChevronLeft size={19} />
                      </button>
                      <button
                        onClick={photos.next}
                        aria-label="Próxima foto"
                        className="grid size-11 place-items-center rounded-full border border-border hover:bg-secondary"
                      >
                        <ChevronRight size={19} />
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* Diferenciais */}
          <section
            id="diferenciais"
            className="relative scroll-mt-20 overflow-hidden bg-ink py-24 text-ink-foreground lg:py-32"
          >
            <div className="pointer-events-none absolute inset-0 bg-glow opacity-70" />
            <div className="relative mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
              <Reveal>
                <Eyebrow>Por que escolher a Yuri Cell</Eyebrow>
                <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-6xl">
                  Mais do que consertar<span className="text-accent">.</span>
                  <br />
                  <em className="font-normal text-ink-muted italic">É cuidar.</em>
                </h2>
                <p className="mt-6 max-w-md text-lg text-ink-muted">
                  Cada aparelho tem uma história. Por isso, nosso atendimento começa ouvindo você e
                  termina entregando tranquilidade.
                </p>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-accent hover:underline"
                >
                  Fale com a nossa equipe <ArrowRight size={16} />
                </a>
              </Reveal>
              <div className="grid gap-4 sm:grid-cols-2">
                {benefits.map((b, i) => (
                  <Reveal key={b.title} delay={i * 0.07}>
                    <div className="h-full rounded-3xl border border-ink-line bg-ink-foreground/5 p-7 backdrop-blur transition hover:bg-ink-foreground/10">
                      <span className="grid size-12 place-items-center rounded-2xl bg-accent text-accent-foreground">
                        <b.icon size={21} />
                      </span>
                      <h3 className="mt-8 font-display text-xl font-bold">{b.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{b.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Avaliações */}
          <section id="depoimentos" className="scroll-mt-20 py-24 lg:py-32">
            <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:px-8">
              <Reveal>
                <Eyebrow>Avaliações no Google</Eyebrow>
                <div className="mt-6 flex items-end gap-3">
                  <span className="font-display text-8xl leading-none font-bold tracking-tighter text-primary">
                    4,7
                  </span>
                  <div className="pb-2">
                    <div className="flex gap-0.5 text-accent">
                      {[0, 1, 2, 3, 4].map((s) => (
                        <Star key={s} size={18} fill="currentColor" />
                      ))}
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">7 avaliações</p>
                  </div>
                </div>
                <h2 className="mt-6 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  Estrelas de quem já confiou.
                </h2>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
                >
                  Confira as avaliações no Google <ArrowUpRight size={16} />
                </a>
              </Reveal>
              <Reveal delay={0.1}>
                <div
                  {...reviews.bind}
                  className="relative rounded-[2rem] border border-border bg-card p-8 shadow-soft sm:p-12"
                >
                  <Quote size={44} className="text-accent" fill="currentColor" />
                  <div className="min-h-[200px]">
                    <AnimatePresence mode="wait" initial={false}>
                      <m.div
                        key={reviews.index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.35 }}
                      >
                        <p className="mt-6 font-display text-2xl leading-snug font-medium text-balance sm:text-3xl">
                          “{review.text}”
                        </p>
                        <div className="mt-8 flex items-center gap-4">
                          <span className="grid size-12 place-items-center rounded-full bg-primary font-bold text-primary-foreground">
                            {review.initials}
                          </span>
                          <div>
                            <b className="block">{review.name}</b>
                            <small className="text-muted-foreground">{review.detail}</small>
                          </div>
                        </div>
                      </m.div>
                    </AnimatePresence>
                  </div>
                  <div className="mt-8 flex items-center gap-2">
                    {testimonials.map((t, i) => (
                      <button
                        key={`${t.name}-${i}`}
                        onClick={() => reviews.setIndex(i)}
                        aria-label={`Ver avaliação ${i + 1}`}
                        aria-current={i === reviews.index ? "true" : undefined}
                        className={`h-2 rounded-full transition-all ${i === reviews.index ? "w-8 bg-accent" : "w-2 bg-border hover:bg-muted-foreground"}`}
                      />
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* Orçamento */}
          <section id="orcamento" className="scroll-mt-20 px-3 pb-24 sm:px-5 lg:pb-32">
            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-primary text-primary-foreground dark:bg-[#3d0a50] dark:text-white">
              <div className="pointer-events-none absolute -top-32 -right-32 size-[28rem] rounded-full bg-accent/40 blur-3xl" />
              <div className="relative grid gap-12 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
                <Reveal>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                    <span className="h-px w-8 bg-accent" /> Vamos resolver juntos
                  </div>
                  <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                    Conte o que aconteceu com seu aparelho.
                  </h2>
                  <p className="mt-5 max-w-md text-lg text-primary-foreground/75 dark:text-white/75">
                    Preencha o formulário e receba uma orientação inicial da nossa equipe. É rápido,
                    gratuito e sem compromisso.
                  </p>
                  <div className="mt-10 space-y-5">
                    {[
                      {
                        i: <Clock3 size={18} />,
                        t: "Resposta rápida",
                        d: "Retornamos assim que possível",
                      },
                      {
                        i: <ShieldCheck size={18} />,
                        t: "Sem compromisso",
                        d: "Você aprova antes do reparo",
                      },
                      {
                        i: <WhatsAppIcon size={18} />,
                        t: "Atendimento pelo WhatsApp",
                        d: "Fale diretamente com nossa equipe",
                      },
                    ].map((x) => (
                      <div key={x.t} className="flex items-center gap-4">
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-foreground/10 text-accent dark:bg-white/10">
                          {x.i}
                        </span>
                        <p className="leading-tight">
                          <b className="block">{x.t}</b>
                          <small className="text-primary-foreground/65 dark:text-white/65">
                            {x.d}
                          </small>
                        </p>
                      </div>
                    ))}
                  </div>
                </Reveal>
                <Reveal delay={0.1}>
                  <div className="rounded-3xl bg-card p-7 text-card-foreground shadow-soft sm:p-9">
                    {sent ? (
                      <div role="status" aria-live="polite" className="py-10 text-center">
                        <span className="mx-auto grid size-16 place-items-center rounded-full bg-whatsapp/15 text-whatsapp">
                          <Check size={28} />
                        </span>
                        <h3 className="mt-6 font-display text-2xl font-bold">Pedido recebido.</h3>
                        <p className="mx-auto mt-3 max-w-sm text-muted-foreground">
                          A conversa foi aberta no WhatsApp da Yuri Cell para a equipe continuar o
                          atendimento.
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
                          <h3 className="font-display text-2xl font-bold">
                            Solicitar orçamento online
                          </h3>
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
                              {...register("name")}
                              placeholder="Como podemos chamar você?"
                              className={inputCls}
                            />
                            {errors.name && (
                              <small className="mt-1.5 block text-destructive">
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
                              {...register("phone")}
                              placeholder="(85) 90000-0000"
                              className={inputCls}
                            />
                            {errors.phone && (
                              <small className="mt-1.5 block text-destructive">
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
                            {...register("device")}
                            placeholder="Ex.: iPhone 13, Galaxy S22..."
                            className={inputCls}
                          />
                          {errors.device && (
                            <small className="mt-1.5 block text-destructive">
                              {errors.device.message}
                            </small>
                          )}
                        </label>
                        <label className="block text-sm font-semibold">
                          Conte um pouco sobre o problema
                          <textarea
                            rows={4}
                            aria-invalid={Boolean(errors.message)}
                            {...register("message")}
                            placeholder="Descreva o que aconteceu com o seu aparelho..."
                            className={`${inputCls} resize-none`}
                          />
                          {errors.message && (
                            <small className="mt-1.5 block text-destructive">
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
                          <ShieldCheck size={13} /> Seus dados serão usados apenas para o
                          atendimento.
                        </p>
                      </form>
                    )}
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section id="duvidas" className="scroll-mt-20 pb-24 lg:pb-32">
            <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
              <Reveal>
                <Eyebrow>Dúvidas frequentes</Eyebrow>
                <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                  Tire suas dúvidas<span className="text-accent">.</span>
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  As respostas para as perguntas mais comuns. Ficou alguma? É só chamar.
                </p>
                <a
                  href="#orcamento"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
                >
                  Fale com nossa equipe <ArrowRight size={16} />
                </a>
              </Reveal>
              <div className="divide-y divide-border border-y border-border">
                {faqs.map((f, i) => {
                  const open = activeFaq === i;
                  return (
                    <div key={f.question}>
                      <button
                        type="button"
                        onClick={() => setActiveFaq(open ? -1 : i)}
                        aria-expanded={open}
                        aria-controls={`faq-${i}`}
                        className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-lg font-semibold sm:text-xl"
                      >
                        {f.question}
                        <span
                          className={`grid size-9 shrink-0 place-items-center rounded-full border transition ${open ? "rotate-180 border-accent bg-accent text-accent-foreground" : "border-border"}`}
                        >
                          <ChevronDown size={17} />
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {open && (
                          <m.div
                            id={`faq-${i}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <p className="max-w-2xl pb-6 leading-relaxed text-muted-foreground">
                              {f.answer}
                            </p>
                          </m.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Localização */}
          <section className="pb-24 lg:pb-32">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <Reveal className="grid overflow-hidden rounded-[2rem] border border-border bg-card lg:grid-cols-2">
                <div className="p-8 sm:p-12">
                  <Eyebrow>Onde estamos</Eyebrow>
                  <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                    Passa aqui para um café <span className="text-primary">e um diagnóstico.</span>
                  </h2>
                  <div className="mt-10 space-y-6">
                    {[
                      {
                        i: <MapPin size={18} />,
                        t: "Endereço da loja",
                        d: "Av. A, 02 — Prefeito José Walter, Fortaleza — CE, 60748-152",
                      },
                      { i: <Phone size={18} />, t: "Telefone / WhatsApp", d: "(85) 98586-7574" },
                      {
                        i: <Store size={18} />,
                        t: "Horário de atendimento",
                        d: "Segunda a sexta · 08:00 às 18:00",
                      },
                    ].map((x) => (
                      <div key={x.t} className="flex gap-4">
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                          {x.i}
                        </span>
                        <p className="leading-snug">
                          <b className="block">{x.t}</b>
                          <small className="text-sm text-muted-foreground">{x.d}</small>
                        </p>
                      </div>
                    ))}
                  </div>
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
                  >
                    <MapPin size={15} /> Abrir no Google Maps
                  </a>
                </div>
                <iframe
                  title="Localização da Yuri Cell no Google Maps"
                  src="https://www.google.com/maps?q=-3.8258687,-38.5501991&hl=pt-BR&z=17&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="min-h-[360px] w-full border-0 grayscale-[30%]"
                />
              </Reveal>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-ink text-ink-foreground">
          <div className="mx-auto max-w-7xl px-5 pt-20 pb-10 lg:px-8">
            <div className="grid gap-12 border-b border-ink-line pb-14 lg:grid-cols-[1.4fr_1fr_1fr]">
              <div>
                <h3 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
                  Vamos cuidar do seu aparelho<span className="text-accent">.</span>
                </h3>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 font-semibold text-accent-foreground shadow-accent"
                >
                  <WhatsAppIcon size={18} /> Falar com a equipe
                </a>
              </div>
              <div className="space-y-3 text-sm">
                <h4 className="mb-4 text-xs font-semibold tracking-widest text-ink-muted uppercase">
                  Navegue
                </h4>
                {nav.map((n) => (
                  <a
                    key={n.id}
                    href={`#${n.id}`}
                    className="block text-ink-foreground/80 hover:text-accent"
                  >
                    {n.label}
                  </a>
                ))}
              </div>
              <div className="space-y-3 text-sm text-ink-foreground/80">
                <h4 className="mb-4 text-xs font-semibold tracking-widest text-ink-muted uppercase">
                  Atendimento
                </h4>
                <p>Av. A, 02 — José Walter</p>
                <p>Fortaleza — CE, 60748-152</p>
                <p>Segunda a sexta · 08:00 às 18:00</p>
                <div className="flex gap-2 pt-3">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="grid size-10 place-items-center rounded-full border border-ink-line hover:bg-ink-foreground/10"
                  >
                    <Instagram size={17} />
                  </a>
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="WhatsApp"
                    className="grid size-10 place-items-center rounded-full border border-ink-line hover:bg-ink-foreground/10"
                  >
                    <WhatsAppIcon size={17} />
                  </a>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-3 pt-8 text-xs text-ink-muted sm:flex-row sm:justify-between">
              <span>© {new Date().getFullYear()} Yuri Cell. Todos os direitos reservados.</span>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="hover:text-ink-foreground"
              >
                Ver ficha no Google Maps · 4,7/5 (7 avaliações)
              </a>
            </div>
          </div>
        </footer>

        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noreferrer"
          aria-label="Chamar no WhatsApp"
          className="fixed right-5 bottom-5 z-30 grid size-14 place-items-center rounded-full bg-whatsapp text-ink shadow-soft transition hover:scale-105"
        >
          <WhatsAppIcon size={26} />
        </a>
      </div>
    </LazyMotion>
  );
}
