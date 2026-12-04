import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

import { faqs } from "@/components/landing/data";
import { Eyebrow, Reveal } from "@/components/landing/primitives";

export function FAQSection() {
  const [activeFaq, setActiveFaq] = useState(0);

  return (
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
          {faqs.map((faq, index) => {
            const open = activeFaq === index;
            const panelId = `faq-${index}`;

            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setActiveFaq(open ? -1 : index)}
                  aria-expanded={open}
                  aria-controls={open ? panelId : undefined}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-lg font-semibold sm:text-xl"
                >
                  {faq.question}
                  <span
                    className={`grid size-9 shrink-0 place-items-center rounded-full border transition ${open ? "rotate-180 border-accent bg-accent text-accent-foreground" : "border-border"}`}
                  >
                    <ChevronDown size={17} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <m.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 leading-relaxed text-muted-foreground">
                        {faq.answer}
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
  );
}
