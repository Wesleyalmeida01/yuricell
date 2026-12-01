import React, { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  ArrowRight,
  BadgeCheck,
  BatteryCharging,
  Check,
  ChevronDown,
  CircleCheck,
  Clock3,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Laptop,
  MapPin,
  MonitorSmartphone,
  Moon,
  Phone,
  Quote,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Store,
  Truck,
  Wrench,
  Zap,
  Sun,
} from 'lucide-react';

const INSTAGRAM_URL = 'https://www.instagram.com/yuri_cell_2018?dlrf=MTV4Z2g4NHY5Zmcxdw==';
const WHATSAPP_NUMBER = '5585985867574';
const GOOGLE_MAPS_URL = 'https://www.google.com/maps/place/Yuri+cell/@-3.8258687,-38.5501991,17z/data=!3m1!4b1!4m6!3m5!1s0x7c74f768ba1882f:0x2e7d416afd687c11!8m2!3d-3.8258687!4d-38.5501991!16s%2Fg%2F11h1yw09p1';

const quoteSchema = z.object({
  name: z.string().trim().min(2, 'Digite seu nome.'),
  phone: z.string().transform((phone) => phone.replace(/\D/g, '')).refine((phone) => phone.length === 10 || phone.length === 11 || ((phone.length === 12 || phone.length === 13) && phone.startsWith('55')), 'Digite um telefone com DDD válido.'),
  device: z.string().trim().min(2, 'Informe o aparelho.'),
  message: z.string().trim().min(8, 'Conte um pouco sobre o problema.'),
});

const services = [
  { icon: Smartphone, tag: 'Mais procurado', title: 'Troca de tela', text: 'Tela quebrada, manchada ou sem toque? Devolvemos a nitidez e a sensibilidade do seu aparelho.' },
  { icon: BatteryCharging, tag: 'Energia de volta', title: 'Conector de carga', text: 'Seu celular só carrega em uma posição? Fazemos a troca do conector com precisão.' },
  { icon: Sparkles, tag: 'Recuperação', title: 'Banho químico', text: 'Seu aparelho molhou? A limpeza técnica reduz a oxidação e ajuda a recuperar a placa.' },
  { icon: Wrench, tag: 'Alta complexidade', title: 'Reparo em placa', text: 'Diagnóstico de bancada para falhas que exigem microscópio, experiência e cuidado.' },
  { icon: Laptop, tag: 'Software', title: 'Formatação de computadores', text: 'Reinstalação e configuração do sistema para deixar seu computador pronto para uso.' },
  { icon: ShieldCheck, tag: 'Cuidado e durabilidade', title: 'Manutenção preventiva', text: 'Limpeza interna e revisão para ajudar a evitar superaquecimento e falhas.' },
  { icon: Zap, tag: 'Mais desempenho', title: 'Upgrade de notebooks e desktops', text: 'Instalação de SSD ou expansão de memória, conforme a compatibilidade do equipamento.' },
  { icon: MonitorSmartphone, tag: 'PC sob medida', title: 'Montagem de equipamento', text: 'Montagem e configuração de computadores conforme os componentes e o uso desejado.' },
];

const benefits = [
  { icon: Zap, title: 'Agilidade de verdade', text: 'Diagnóstico claro e prazo combinado desde o primeiro atendimento.' },
  { icon: BadgeCheck, title: 'Peças de qualidade', text: 'Componentes selecionados e serviço feito para durar.' },
  { icon: ShieldCheck, title: '90 dias de garantia', text: 'Seu reparo protegido para você ficar tranquilo depois da entrega.' },
  { icon: CircleCheck, title: 'Orçamento gratuito', text: 'Você aprova o serviço antes de qualquer reparo.' },
];

const testimonials = [
  { name: 'Marcel Lopes', detail: 'Avaliação escrita no Google', text: 'Profissional excelente, atencioso e capaz de lidar com qualquer problema que possa surgir com seu celular!', initials: 'ML' },
  { name: 'Keke Almeida', detail: 'Avaliação escrita no Google', text: 'Confiança e qualidade, com uma equipe de trabalho habilidosa. Sem falar no atendimento diferenciado.', initials: 'KA' },
  { name: 'Apolonia Souza', detail: 'Avaliação escrita no Google', text: 'Excelente atendimento, com grande variedade de opções. Recomendo muito.', initials: 'AS' },
  { name: 'Ana Beatriz', detail: 'Avaliação neutra', text: 'Atendimento claro, com explicação sobre o problema e opções antes da realização do serviço.', initials: 'AB' },
  { name: 'Fernando Marcos', detail: 'Avaliação neutra', text: 'Equipe atenciosa e demonstração de cuidado com o aparelho durante o diagnóstico.', initials: 'FM' },
  { name: 'Isabel Fernandes', detail: 'Avaliação neutra', text: 'O processo foi organizado, com comunicação sobre o prazo e o orçamento antes do conserto.', initials: 'IF' },
  { name: 'Carlos Mendes', detail: 'Avaliação neutra', text: 'Suporte próximo e orientação objetiva para encontrar a melhor solução para o aparelho.', initials: 'CM' },
];

const faqs = [
  { question: 'Qual é o prazo para o conserto?', answer: 'O prazo varia conforme o diagnóstico e a disponibilidade das peças. Após avaliar o aparelho, informaremos uma previsão antes de iniciar o serviço.' },
  { question: 'Qual é o prazo de garantia dos serviços?', answer: 'Os reparos contam com garantia de até 90 dias, conforme o serviço realizado e as condições apresentadas no orçamento.' },
  { question: 'É necessário agendar o atendimento?', answer: 'O agendamento não é obrigatório. Para confirmar a disponibilidade ou esclarecer dúvidas antes de ir à loja, entre em contato pelo WhatsApp.' },
  { question: 'O orçamento é gratuito?', answer: 'Sim. A avaliação inicial e o orçamento são gratuitos e sem compromisso. O serviço só será realizado após sua aprovação.' },
];

const deviceCategories = ['CELULARES', 'NOTEBOOKS', 'TABLETS', 'SMARTWATCHES', 'DESKTOPS'];

function WhatsAppIcon({ size = 18 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" focusable="false">
      <path d="M12.04 2a9.93 9.93 0 0 0-8.53 15.02L2.2 22l5.15-1.35A9.96 9.96 0 1 0 12.04 2Zm0 18.12a8.14 8.14 0 0 1-4.15-1.14l-.3-.18-3.06.8.82-2.98-.2-.31a8.16 8.16 0 1 1 6.89 3.81Zm4.48-6.11c-.25-.13-1.48-.73-1.71-.82-.23-.08-.4-.12-.56.13-.17.25-.65.82-.8.98-.15.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.48-1.39-1.73-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.65.31-.23.25-.86.84-.86 2.06s.88 2.4 1 2.57c.13.17 1.73 2.64 4.19 3.7.59.26 1.05.41 1.41.52.59.19 1.12.16 1.54.1.47-.07 1.48-.61 1.69-1.19.21-.59.21-1.09.15-1.19-.06-.11-.23-.17-.48-.29Z" />
    </svg>
  );
}

const servicePhotos = [
  {
    image: 'servico-android-tela-1.jpeg',
    title: 'Samsung Galaxy A02s',
    service: 'Reparo de tela',
    alt: 'Smartphone Android com tela danificada ao lado de outro aparelho com a tela funcionando',
  },
  {
    image: 'servico-android-tela-2.jpeg',
    title: 'Motorola Moto E7',
    service: 'Reparo de tela',
    alt: 'Dois smartphones Android: um em funcionamento e outro com a tela quebrada',
  },
  {
    image: 'servico-iphone.jpeg',
    title: 'iPhone 6s',
    service: 'Manutenção interna',
    alt: 'iPhone com botão Home e componentes internos removidos para manutenção',
  },
  {
    image: 'servico-nokia.jpeg',
    title: 'Nokia K22',
    service: 'Manutenção de bateria',
    alt: 'Celular Nokia aberto para manutenção, com a bateria removida',
  },
];

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function whatsappUrl(message = 'Olá, Yuri Cell! Gostaria de solicitar um orçamento.') {
  if (!WHATSAPP_NUMBER) return '#orcamento';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const reveal = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return window.localStorage.getItem('yuricell-theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeServicePhoto, setActiveServicePhoto] = useState(0);
  const [pausePhotoCarousel, setPausePhotoCarousel] = useState(false);
  const [pauseTestimonialCarousel, setPauseTestimonialCarousel] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [quoteSectionVisible, setQuoteSectionVisible] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(quoteSchema) });
  const revealInitial = reducedMotion ? 'visible' : 'hidden';
  const brandLogoSrc = `${import.meta.env.BASE_URL}${darkMode ? 'yuricell-symbol-dark.png' : 'yuricell-symbol-transparent.png'}`;

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = (event) => setReducedMotion(event.matches);
    motionPreference.addEventListener('change', updateMotionPreference);

    return () => motionPreference.removeEventListener('change', updateMotionPreference);
  }, []);

  useEffect(() => {
    const quoteSection = document.getElementById('orcamento');
    if (!quoteSection) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      setQuoteSectionVisible(entry.isIntersecting);
    }, { threshold: 0.05 });
    observer.observe(quoteSection);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (pauseTestimonialCarousel || reducedMotion) return undefined;

    const reviewTimer = window.setInterval(() => {
      setActiveTestimonial((current) => (current + 1) % testimonials.length);
    }, 3000);

    return () => window.clearInterval(reviewTimer);
  }, [pauseTestimonialCarousel, reducedMotion]);

  useEffect(() => {
    if (pausePhotoCarousel || reducedMotion) return undefined;

    const photoTimer = window.setInterval(() => {
      setActiveServicePhoto((current) => (current + 1) % servicePhotos.length);
    }, 3000);

    return () => window.clearInterval(photoTimer);
  }, [pausePhotoCarousel, reducedMotion]);

  const onSubmit = (data) => {
    const message = `Olá, Yuri Cell! Meu nome é ${data.name}.\nAparelho: ${data.device}\nTelefone: ${data.phone}\nProblema: ${data.message}`;
    setSubmitError('');
    if (!WHATSAPP_NUMBER) {
      setSubmitError('O contato pelo WhatsApp está temporariamente indisponível. Tente novamente mais tarde.');
      return;
    }
    const whatsappWindow = window.open(whatsappUrl(message), '_blank');
    if (!whatsappWindow) {
      setSubmitError('Não foi possível abrir o WhatsApp. Permita pop-ups ou use o botão de contato no site para falar com a equipe.');
      return;
    }
    whatsappWindow.opener = null;
    setSent(true);
    reset();
  };

  const toggleTheme = () => {
    const next = !darkMode;
    setDarkMode(next);
    try {
      window.localStorage.setItem('yuricell-theme', next ? 'dark' : 'light');
    } catch {
      // Theme still applies for the current visit if storage is unavailable.
    }
  };

  return (
    <div className={darkMode ? 'site-shell dark-theme' : 'site-shell'}>
      <div className="top-strip">
        <div className="container top-strip-inner">
          <span><span className="dot-live" /> Atendimento técnico com garantia de 90 dias</span>
          <span className="top-strip-right"><Clock3 size={14} /> Segunda a sexta · 08:00 às 18:00</span>
        </div>
      </div>

      <header className="navbar">
        <div className="container nav-inner">
          <button className="brand" onClick={() => scrollToId('inicio')} aria-label="Voltar ao início">
            <span className="brand-mark"><img src={brandLogoSrc} alt="" /></span>
            <span className="brand-copy"><span className="brand-name"><strong>Yuri</strong><b>Cell</b></span><small>assistência técnica</small></span>
          </button>
          <nav id="primary-navigation" className={menuOpen ? 'nav-links nav-links-open' : 'nav-links'}>
            <button onClick={() => { scrollToId('servicos'); setMenuOpen(false); }}>Serviços</button>
            <button onClick={() => { scrollToId('diferenciais'); setMenuOpen(false); }}>Por que a Yuri Cell</button>
            <button onClick={() => { scrollToId('depoimentos'); setMenuOpen(false); }}>Avaliações</button>
            <button onClick={() => { scrollToId('duvidas'); setMenuOpen(false); }}>Dúvidas</button>
          </nav>
          <button className="theme-toggle" onClick={toggleTheme} aria-label={darkMode ? 'Ativar tema claro' : 'Ativar tema escuro'} title={darkMode ? 'Ativar tema claro' : 'Ativar tema escuro'}>
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a className="nav-cta" href={whatsappUrl()} onClick={(event) => { if (!WHATSAPP_NUMBER) { event.preventDefault(); scrollToId('orcamento'); } }}><WhatsAppIcon size={17} /> Pedir orçamento</a>
          <button
            className={menuOpen ? 'menu-toggle menu-toggle-open' : 'menu-toggle'}
            onClick={() => setMenuOpen((value) => !value)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
          >
            <span className="menu-toggle-line" />
            <span className="menu-toggle-line" />
            <span className="menu-toggle-line" />
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          <div className="container hero-grid">
            <motion.div className="hero-copy" initial={revealInitial} animate="visible" variants={reveal}>
              <div className="eyebrow"><span className="eyebrow-line" /> ASSISTÊNCIA TÉCNICA ESPECIALIZADA</div>
              <h1>Seu aparelho em boas mãos<span className="accent-dot">.</span></h1>
              <p className="hero-lead">Consertamos celulares e notebooks com transparência, agilidade e o cuidado que o seu aparelho merece.</p>
              <div className="hero-actions">
                <a className="button button-primary" href={whatsappUrl()} onClick={(event) => { if (!WHATSAPP_NUMBER) { event.preventDefault(); scrollToId('orcamento'); } }}><WhatsAppIcon size={19} /> Solicitar orçamento <ArrowRight size={17} /></a>
                <button className="button button-ghost" onClick={() => scrollToId('servicos')}>Conhecer serviços <ArrowRight size={17} /></button>
              </div>
              <div className="hero-trust"><div className="avatar-stack"><span>YC</span><span>✓</span><span>★</span></div><div><div className="stars"><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /></div><p>4,7 estrelas no Google · 7 avaliações</p></div></div>
            </motion.div>
            <motion.div className="hero-visual" initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reducedMotion ? 0 : 0.7, delay: 0.15 }}>
              <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
              <div className="device-card phone-card"><div className="phone-notch" /><div className="phone-screen"><div className="screen-label">YURI CELL</div><div className="screen-logo"><img src={`${import.meta.env.BASE_URL}yuricell-symbol.jpg`} alt="Yuri Cell" /></div><span className="screen-status"><Check size={12} /> pronto para voltar</span></div></div>
              <div className="device-card laptop-card"><div className="laptop-top"><div className="laptop-camera" /><div className="laptop-ui"><span /><span /><span /></div></div><div className="laptop-base" /></div>
              <div className="floating-badge warranty-badge"><ShieldCheck size={21} /><span><b>90 dias</b><small>de garantia</small></span></div>
              <div className="floating-badge pickup-badge"><Truck size={20} /><span><b>Leva & traz</b><small>consulte disponibilidade</small></span></div>
              <div className="visual-caption"><span className="caption-icon"><Wrench size={16} /></span><span><b>Diagnóstico preciso</b><small>Feito por quem entende</small></span></div>
            </motion.div>
          </div>
          <div className="hero-bottom container"><div className="hero-bottom-item"><Check size={16} /> Orçamento sem compromisso</div><div className="hero-bottom-item"><Check size={16} /> Peças de qualidade</div><div className="hero-bottom-item"><Check size={16} /> Atendimento próximo</div></div>
        </section>

        <section className="services-section section" id="servicos">
          <div className="container">
            <motion.div className="section-heading" initial={revealInitial} whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={reveal}><div><div className="eyebrow"><span className="eyebrow-line" /> O QUE A GENTE FAZ</div><h2>Seu problema tem solução<span className="accent-dot">.</span></h2></div><p>Do reparo mais simples ao diagnóstico avançado, nossa bancada está pronta para cuidar do seu aparelho.</p></motion.div>
            <div className="service-grid">{services.map((service, index) => <motion.article className="service-card" key={service.title} initial={revealInitial} whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={{ ...reveal, visible: { ...reveal.visible, transition: { ...reveal.visible.transition, delay: index * 0.07 } } }}><div className="service-icon"><service.icon size={23} /></div><span className="service-tag">{service.tag}</span><h3>{service.title}</h3><p>{service.text}</p><button onClick={() => scrollToId('orcamento')}>Quero esse serviço <ArrowRight size={15} /></button></motion.article>)}</div>
          </div>
        </section>

        <section className="marquee-section" aria-label="Categorias de aparelhos atendidos">
          <div className="marquee-track">
            {[0, 1].map((group) => (
              <div className="marquee-group" key={group} aria-hidden={group === 1}>
                {deviceCategories.map((category) => (
                  <React.Fragment key={category}>
                    <span>{category}</span>
                    <i aria-hidden="true">✦</i>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section
          className="work-gallery-section section"
          id="trabalhos"
          onFocusCapture={() => setPausePhotoCarousel(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setPausePhotoCarousel(false);
          }}
        >
          <div className="container">
            <motion.div className="section-heading" initial={revealInitial} whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal}>
              <div>
                <div className="eyebrow"><span className="eyebrow-line" /> SERVIÇOS REALIZADOS</div>
                <h2>Um pouco do nosso trabalho<span className="accent-dot">.</span></h2>
              </div>
              <p>Confira alguns aparelhos que passaram pela nossa assistência técnica.</p>
            </motion.div>
            <motion.div
              className="work-gallery-card"
              initial={revealInitial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={reveal}
              role="region"
              aria-label="Carrossel de serviços realizados"
              aria-roledescription="carrossel"
              onMouseEnter={() => setPausePhotoCarousel(true)}
              onMouseLeave={() => setPausePhotoCarousel(false)}
            >
              <div className="work-gallery-image">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={servicePhotos[activeServicePhoto].image}
                    src={`${import.meta.env.BASE_URL}${servicePhotos[activeServicePhoto].image}`}
                    alt={servicePhotos[activeServicePhoto].alt}
                    initial={{ opacity: 0, scale: 1.015 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: reducedMotion ? 0 : 0.55, ease: 'easeInOut' }}
                  />
                </AnimatePresence>
              </div>
              <div className="work-gallery-info" role="group" aria-roledescription="slide" aria-label={`Foto ${activeServicePhoto + 1} de ${servicePhotos.length}`}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={servicePhotos[activeServicePhoto].image}
                    className="work-gallery-caption"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: reducedMotion ? 0 : 0.3, ease: 'easeOut' }}
                  >
                    <span className="service-tag">ASSISTÊNCIA TÉCNICA</span>
                    <h3>{servicePhotos[activeServicePhoto].title}</h3>
                    <div className="work-gallery-service"><Wrench size={16} /> {servicePhotos[activeServicePhoto].service}</div>
                  </motion.div>
                </AnimatePresence>
                <div className="work-gallery-controls">
                  <div className="control-dots">
                    {servicePhotos.map((photo, index) => (
                      <button
                        key={photo.image}
                        className={index === activeServicePhoto ? 'active' : ''}
                        onClick={() => setActiveServicePhoto(index)}
                        aria-label={`Ver foto ${index + 1}: ${photo.title}`}
                        aria-current={index === activeServicePhoto ? 'true' : undefined}
                      />
                    ))}
                  </div>
                  <div className="work-gallery-arrows">
                    <button
                      onClick={() => setActiveServicePhoto((current) => (current - 1 + servicePhotos.length) % servicePhotos.length)}
                      aria-label="Ver foto anterior"
                    ><ChevronLeft size={20} /></button>
                    <button
                      onClick={() => setActiveServicePhoto((current) => (current + 1) % servicePhotos.length)}
                      aria-label="Ver próxima foto"
                    ><ChevronRight size={20} /></button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="benefits-section section" id="diferenciais">
          <div className="container benefits-layout"><motion.div className="benefits-intro" initial={revealInitial} whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal}><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> POR QUE ESCOLHER A YURI CELL</div><h2>Mais do que consertar<span className="accent-dot">.</span><br /><em>É cuidar.</em></h2><p>Cada aparelho tem uma história. Por isso, nosso atendimento começa ouvindo você e termina entregando tranquilidade.</p><a className="text-link" href={whatsappUrl()} onClick={(event) => { if (!WHATSAPP_NUMBER) { event.preventDefault(); scrollToId('orcamento'); } }}>Fale com a nossa equipe <ArrowRight size={16} /></a></motion.div><div className="benefits-grid">{benefits.map((benefit, index) => <motion.div className="benefit-item" key={benefit.title} initial={revealInitial} whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={{ ...reveal, visible: { ...reveal.visible, transition: { ...reveal.visible.transition, delay: index * 0.07 } } }}><div className="benefit-icon"><benefit.icon size={20} /></div><div><h3>{benefit.title}</h3><p>{benefit.text}</p></div></motion.div>)}</div></div>
        </section>

        <section className="testimonials-section section" id="depoimentos">
          <div className="container testimonials-layout">
            <motion.div className="section-heading compact" initial={revealInitial} whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal}>
              <div><div className="eyebrow"><span className="eyebrow-line" /> AVALIAÇÕES NO GOOGLE</div><h2>4,7 estrelas de quem<br /><span className="purple-text">já confiou.</span></h2><a className="text-link reviews-link" href={GOOGLE_MAPS_URL} target="_blank" rel="noreferrer">Confira as avaliações no Google <ArrowRight size={16} /></a></div>
            </motion.div>
            <motion.div
              className="testimonial-feature"
              initial={revealInitial}
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{ ...reveal, visible: { ...reveal.visible, transition: { ...reveal.visible.transition, delay: 0.12 } } }}
              onMouseEnter={() => setPauseTestimonialCarousel(true)}
              onMouseLeave={() => setPauseTestimonialCarousel(false)}
              onFocusCapture={() => setPauseTestimonialCarousel(true)}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setPauseTestimonialCarousel(false);
              }}
            >
              <div className="quote-mark">{testimonials[activeTestimonial].text ? <Quote size={24} fill="currentColor" /> : <Star size={24} fill="currentColor" />}</div>
              <AnimatePresence mode="wait" initial={false}><motion.div key={activeTestimonial} className="testimonial-slide" initial={{ y: 10 }} animate={{ y: 0 }} exit={{ y: -10 }} transition={{ duration: reducedMotion ? 0 : 0.38, ease: 'easeOut' }}>{testimonials[activeTestimonial].text ? <p className="testimonial-text">“{testimonials[activeTestimonial].text}”</p> : <p className="testimonial-text">Esta avaliação foi registrada no Google, mas não tem comentário escrito.</p>}<div className="testimonial-author"><div className="author-avatar">{testimonials[activeTestimonial].initials}</div><div><strong>{testimonials[activeTestimonial].name}</strong><small>{testimonials[activeTestimonial].detail}</small></div></div></motion.div></AnimatePresence>
              <div className="testimonial-controls"><div className="control-dots">{testimonials.map((item, index) => <button key={`${item.name}-${index}`} className={index === activeTestimonial ? 'active' : ''} onClick={() => setActiveTestimonial(index)} aria-label={`Ver avaliação ${index + 1}`} aria-current={index === activeTestimonial ? 'true' : undefined} />)}</div></div>
            </motion.div>
          </div>
        </section>

        <section className="quote-section section" id="orcamento">
          <div className="container quote-layout">
            <motion.div className="quote-info" initial={revealInitial} whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal}>
              <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> VAMOS RESOLVER JUNTOS</div>
              <h2>Conte o que aconteceu com seu aparelho<span className="accent-dot">.</span></h2>
              <p>Preencha o formulário e receba uma orientação inicial da nossa equipe. É rápido, gratuito e sem compromisso.</p>
              <div className="quote-info-list">
                <div><span><Clock3 size={17} /></span><p><b>Resposta rápida</b><small>Retornamos assim que possível</small></p></div>
                <div><span><ShieldCheck size={17} /></span><p><b>Sem compromisso</b><small>Você aprova antes do reparo</small></p></div>
                <div><span><WhatsAppIcon size={17} /></span><p><b>Atendimento pelo WhatsApp</b><small>Fale diretamente com nossa equipe</small></p></div>
              </div>
            </motion.div>
            <motion.div className="quote-form-wrap" initial={revealInitial} whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={{ ...reveal, visible: { ...reveal.visible, transition: { ...reveal.visible.transition, delay: 0.1 } } }}>
              {sent ? (
                <div className="success-state">
                  <div className="success-icon"><Check size={26} /></div>
                  <h3>Pedido recebido.</h3>
                  <p>Seu pedido foi preparado e a conversa será aberta no WhatsApp da Yuri Cell para a equipe continuar o atendimento.</p>
                  <button className="button button-primary" onClick={() => { setSent(false); scrollToId('inicio'); }}>Voltar ao início <ArrowRight size={17} /></button>
                </div>
              ) : (
                <form className="quote-form" onSubmit={handleSubmit(onSubmit)}>
                  <div className="form-head"><div><h3>Solicitar orçamento online</h3><p>Quanto mais detalhes, melhor conseguimos ajudar.</p></div></div>
                  <div className="form-row">
                    <label>Seu nome<input autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} {...register('name')} placeholder="Como podemos chamar você?" />{errors.name && <small className="field-error" id="name-error">{errors.name.message}</small>}</label>
                    <label>WhatsApp / telefone<input type="tel" inputMode="tel" autoComplete="tel" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'phone-error' : undefined} {...register('phone')} placeholder="(00) 00000-0000" />{errors.phone && <small className="field-error" id="phone-error">{errors.phone.message}</small>}</label>
                  </div>
                  <label>Qual aparelho?<input autoComplete="off" aria-invalid={Boolean(errors.device)} aria-describedby={errors.device ? 'device-error' : undefined} {...register('device')} placeholder="Ex.: iPhone 13, Galaxy S22..." />{errors.device && <small className="field-error" id="device-error">{errors.device.message}</small>}</label>
                  <label>Conte um pouco sobre o problema<textarea aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} {...register('message')} placeholder="Descreva o que aconteceu com o seu aparelho..." rows={3} />{errors.message && <small className="field-error" id="message-error">{errors.message.message}</small>}</label>
                  <button className="button button-primary form-submit" type="submit" disabled={isSubmitting}>
                    <WhatsAppIcon size={17} /> {isSubmitting ? 'Enviando...' : 'Enviar pedido de orçamento'} <ArrowRight size={17} />
                  </button>
                  {submitError && <p className="field-error submit-error" role="alert">{submitError}</p>}
                  <p className="form-note"><ShieldCheck size={13} /> Seus dados serão usados apenas para o atendimento.</p>
                </form>
              )}
            </motion.div>
          </div>
        </section>

        <section className="faq-section section" id="duvidas">
          <div className="container faq-layout">
            <motion.div className="faq-intro" initial={revealInitial} whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal}>
              <div className="eyebrow"><span className="eyebrow-line" /> DÚVIDAS FREQUENTES</div>
              <h2>Tire suas dúvidas com a Yuri Cell<span className="accent-dot">.</span></h2>
              <p>Consulte as respostas às perguntas mais frequentes sobre nossos serviços. Nossa equipe está à disposição para ajudar.</p>
              <button className="text-link" onClick={() => scrollToId('orcamento')}>Fale com nossa equipe <ArrowRight size={16} /></button>
            </motion.div>
            <motion.div className="faq-list" initial={revealInitial} whileInView="visible" viewport={{ once: true, amount: 0.12 }} variants={{ ...reveal, visible: { ...reveal.visible, transition: { ...reveal.visible.transition, delay: 0.1 } } }}>
              {faqs.map((faq, index) => (
                <div className={activeFaq === index ? 'faq-item faq-open' : 'faq-item'} key={faq.question}>
                  <button onClick={() => setActiveFaq(activeFaq === index ? -1 : index)}>
                    <span>{faq.question}</span>
                    <ChevronDown size={18} />
                  </button>
                  <AnimatePresence initial={false}>
                    {activeFaq === index && (
                      <motion.div className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                        <p>{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="location-section"><div className="container location-card"><motion.div className="location-copy" initial={revealInitial} whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={reveal}><div className="eyebrow"><span className="eyebrow-line" /> ONDE ESTAMOS</div><h2>Passa aqui para um café<br /><span className="purple-text">e um diagnóstico.</span></h2><div className="location-details"><div className="location-detail"><span><MapPin size={17} /></span><p><b>Endereço da loja</b><small>Av. A, 02 — Prefeito José Walter<br />Fortaleza — CE, 60748-152</small></p></div><div className="location-detail"><span><Phone size={17} /></span><p><b>Telefone / WhatsApp</b><small>(85) 98586-7574</small></p></div><div className="location-detail"><span><Store size={17} /></span><p><b>Horário de atendimento</b><small>Segunda a sexta · 08:00 às 18:00</small></p></div></div></motion.div><motion.div className="map-placeholder" initial={revealInitial} whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={{ ...reveal, visible: { ...reveal.visible, transition: { ...reveal.visible.transition, delay: 0.1 } } }}><iframe title="Localização da Yuri Cell no Google Maps" src="https://www.google.com/maps?q=-3.8258687,-38.5501991&hl=pt-BR&z=17&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><a className="map-label" href={GOOGLE_MAPS_URL} target="_blank" rel="noreferrer"><MapPin size={14} /> Abrir localização no Maps</a></motion.div></div></section>
      </main>

      <footer className="footer"><motion.div className="container footer-main" initial={revealInitial} whileInView="visible" viewport={{ once: true, amount: 0.08 }} variants={reveal}><div className="footer-brand"><div className="brand footer-brand-logo"><span className="brand-mark"><img src={`${import.meta.env.BASE_URL}yuricell-symbol.jpg`} alt="" /></span><span className="brand-copy"><span className="brand-name"><strong>Yuri</strong><b>Cell</b></span><small>assistência técnica</small></span></div><p>Seu aparelho em boas mãos. Tecnologia, cuidado e transparência em cada reparo.</p><div className="social-links"><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a><a href={whatsappUrl()} aria-label="WhatsApp"><WhatsAppIcon size={17} /></a></div></div><div className="footer-column"><h4>Navegue</h4><button onClick={() => scrollToId('servicos')}>Serviços</button><button onClick={() => scrollToId('diferenciais')}>Diferenciais</button><button onClick={() => scrollToId('depoimentos')}>Avaliações</button><button onClick={() => scrollToId('duvidas')}>Dúvidas frequentes</button></div><div className="footer-column"><h4>Atendimento</h4><span>Av. A, 02 — José Walter</span><span>Fortaleza — CE, 60748-152</span><span>Segunda a sexta · 08:00 às 18:00</span></div><div className="footer-cta"><span className="footer-kicker">PRECISA DE AJUDA?</span><h3>Vamos cuidar<br />do seu aparelho<span className="accent-dot">.</span></h3><button className="button button-primary" onClick={() => scrollToId('orcamento')}><WhatsAppIcon size={17} /> Falar com a equipe</button></div></motion.div><motion.div className="container footer-bottom" initial={revealInitial} whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal}><span>© {new Date().getFullYear()} Yuri Cell. Todos os direitos reservados.</span><a href={GOOGLE_MAPS_URL} target="_blank" rel="noreferrer">Ver ficha no Google Maps · 4,7/5 (7 avaliações)</a></motion.div></footer>
      {!quoteSectionVisible && <a className="floating-whatsapp" href={whatsappUrl()} onClick={(event) => { if (!WHATSAPP_NUMBER) { event.preventDefault(); scrollToId('orcamento'); } }} aria-label="Solicitar orçamento"><WhatsAppIcon size={22} /><span>Orçamento</span></a>}
    </div>
  );
}
