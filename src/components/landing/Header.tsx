import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import { WhatsAppIcon } from "@/components/landing/WhatsAppIcon";
import { navItems, publicAssetUrl, whatsappUrl } from "@/components/landing/data";

const logo = publicAssetUrl("yuricell-symbol-dark.png");

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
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
            <img src={logo} alt="" className="size-9 object-contain" />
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
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${scrolled ? "text-muted-foreground hover:bg-secondary hover:text-foreground" : "text-ink-foreground/80 hover:bg-ink-foreground/10 hover:text-ink-foreground"}`}
            >
              {item.label}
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
            onClick={() => setMenuOpen((open) => !open)}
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
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMenuOpen(false)}
              className="block rounded-xl px-3 py-3 font-medium hover:bg-secondary"
            >
              {item.label}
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
  );
}
