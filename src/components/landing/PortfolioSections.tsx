import { AnimatePresence, m, useInView } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Quote, Star, Wrench } from "lucide-react";
import { useRef } from "react";

import { Reveal, Eyebrow } from "@/components/landing/primitives";
import { GOOGLE_MAPS_URL, servicePhotos, testimonials } from "@/components/landing/data";
import { useAutoAdvance } from "@/hooks/use-auto-advance";
import business from "@/data/business.json";

export function WorkGallery() {
  const photos = useAutoAdvance(servicePhotos.length);
  const photo = servicePhotos[photos.index] ?? servicePhotos[0]!;

  return (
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
                {servicePhotos.map((item, index) => (
                  <button
                    key={item.image}
                    onClick={() => photos.setIndex(index)}
                    aria-label={`Ver foto ${index + 1}: ${item.title}`}
                    aria-current={index === photos.index ? "true" : undefined}
                    className={`overflow-hidden rounded-xl border-2 transition ${index === photos.index ? "border-accent" : "border-transparent opacity-60 hover:opacity-100"}`}
                  >
                    <img
                      src={item.image}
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
  );
}

export function ReviewsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });
  const reviewGroups = Array.from({ length: Math.ceil(testimonials.length / 2) }, (_, index) =>
    testimonials.slice(index * 2, index * 2 + 2),
  );
  const reviews = useAutoAdvance(reviewGroups.length, isInView);
  const reviewGroup = reviewGroups[reviews.index] ?? reviewGroups[0]!;

  return (
    <section ref={sectionRef} id="depoimentos" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:px-8">
        <Reveal>
          <Eyebrow>Avaliações no Google</Eyebrow>
          <div className="mt-6 flex items-end gap-3">
            <span className="font-display text-8xl leading-none font-bold tracking-tighter text-primary">
              {business.googleRating.value.toLocaleString("pt-BR", {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
              })}
            </span>
            <div className="pb-2">
              <div className="flex gap-0.5 text-accent">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {business.googleRating.count} avaliações
              </p>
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
            role="region"
            aria-roledescription="carrossel"
            aria-label="Avaliações dos clientes"
            className="relative rounded-[2rem] border border-border bg-card p-6 shadow-soft sm:p-8"
          >
            <div className="mb-5 flex items-center gap-2 text-accent">
              <Quote size={28} fill="currentColor" />
              <span className="text-sm font-semibold">Clientes no Google</span>
            </div>
            <div className="min-h-[260px]">
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={reviews.index}
                  className="grid gap-4 md:grid-cols-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                >
                  {reviewGroup.map((review) => (
                    <article
                      key={review.name}
                      className="flex min-h-[260px] flex-col justify-between rounded-2xl border border-border bg-background/60 p-5 sm:p-6"
                    >
                      <p className="font-display text-lg leading-snug font-medium text-balance sm:text-xl">
                        “{review.text}”
                      </p>
                      <div className="mt-6 flex items-center gap-3">
                        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary font-bold text-primary-foreground">
                          {review.initials}
                        </span>
                        <div>
                          <b className="block">{review.name}</b>
                          <small className="text-muted-foreground">{review.detail}</small>
                        </div>
                      </div>
                    </article>
                  ))}
                </m.div>
              </AnimatePresence>
            </div>
            <div className="mt-8 flex items-center gap-2">
              {reviewGroups.map((_, index) => (
                <button
                  key={index}
                  onClick={() => reviews.setIndex(index)}
                  aria-label={`Ver conjunto de avaliações ${index + 1}`}
                  aria-current={index === reviews.index ? "true" : undefined}
                  className={`h-2 rounded-full transition-all ${index === reviews.index ? "w-8 bg-accent" : "w-2 bg-border hover:bg-muted-foreground"}`}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
