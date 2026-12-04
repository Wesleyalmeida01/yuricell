import { domAnimation, LazyMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Instagram,
  MapPin,
  Phone,
  ShieldCheck,
  Store,
  Wrench,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/landing/WhatsAppIcon";
import { Header } from "@/components/landing/Header";
import { FAQSection } from "@/components/landing/FAQSection";
import { HeroSection } from "@/components/landing/HeroSection";
import { ReviewsSection, WorkGallery } from "@/components/landing/PortfolioSections";
import { QuoteForm } from "@/components/landing/QuoteForm";
import { Eyebrow, Reveal } from "@/components/landing/primitives";
import business from "@/data/business.json";
import {
  GOOGLE_MAPS_URL,
  INSTAGRAM_URL,
  benefits,
  navItems,
  services,
  whatsappUrl,
} from "@/components/landing/data";

export default function Index() {
  return (
    <LazyMotion features={domAnimation}>
      <div className="min-h-screen bg-background font-sans text-foreground antialiased">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-foreground"
        >
          Pular para o conteúdo
        </a>

        <Header />

        <main id="conteudo">
          <HeroSection />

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

          <WorkGallery />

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

          <ReviewsSection />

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
                  <QuoteForm />
                </Reveal>
              </div>
            </div>
          </section>

          <FAQSection />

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
                        d: business.address.display,
                      },
                      {
                        i: <Phone size={18} />,
                        t: "Telefone / WhatsApp",
                        d: business.telephoneDisplay,
                      },
                      {
                        i: <Store size={18} />,
                        t: "Horário de atendimento",
                        d: business.openingHours.display,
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
                  src={business.location.mapEmbedUrl}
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
                {navItems.map((n) => (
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
                <p>{business.address.shortDisplay}</p>
                <p>
                  {business.address.locality} — {business.address.region},{" "}
                  {business.address.postalCode}
                </p>
                <p>{business.openingHours.display}</p>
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
                Ver ficha no Google Maps ·{" "}
                {business.googleRating.value.toLocaleString("pt-BR", {
                  minimumFractionDigits: 1,
                  maximumFractionDigits: 1,
                })}
                /5 ({business.googleRating.count} avaliações)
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
