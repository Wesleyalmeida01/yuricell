import React, { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock3,
  ChevronLeft,
  ChevronRight,
  Instagram,
  MapPin,
  Moon,
  Pause,
  Play,
  Phone,
  Quote,
  ShieldCheck,
  Star,
  Store,
  Wrench,
  Sun,
} from 'lucide-react';
import WhatsAppIcon from './components/WhatsAppIcon';
import { GOOGLE_MAPS_URL, INSTAGRAM_URL, WHATSAPP_NUMBER } from './config/site';
import { benefits, deviceCategories, faqs, servicePhotos, services, testimonials } from './data/siteData';

const quoteSchema = z.object({
  name: z.string().trim().min(2, 'Digite seu nome.'),
  phone: z.string().transform((phone) => phone.replace(/\D/g, '')).refine((phone) => phone.length === 10 || phone.length === 11 || ((phone.length === 12 || phone.length === 13) && phone.startsWith('55')), 'Digite um telefone com DDD válido.'),
  device: z.string().trim().min(2, 'Informe o aparelho.'),
  message: z.string().trim().min(8, 'Conte um pouco sobre o problema.'),
});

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
  const [scrolled, setScrolled] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeServicePhoto, setActiveServicePhoto] = useState(0);
  const [pausePhotoCarousel, setPausePhotoCarousel] = useState(false);
  const [pauseTestimonialCarousel, setPauseTestimonialCarousel] = useState(false);
  const [photosPlaying, setPhotosPlaying] = useState(true);
  const [testimonialsPlaying, setTestimonialsPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [quoteSectionVisible, setQuoteSectionVisible] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(quoteSchema) });
  const revealInitial = reducedMotion ? 'visible' : 'hidden';
  const brandLogoSrc = `${import.meta.env.BASE_URL}${darkMode || !scrolled ? 'yuricell-symbol-dark.png' : 'yuricell-symbol-transparent.png'}`;

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 20);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });

    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = (event) => setReducedMotion(event.matches);
    motionPreference.addEventListener('change', updateMotionPreference);

    return () => motionPreference.removeEventListener('change', updateMotionPreference);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark-theme', darkMode);
    document.documentElement.style.colorScheme = darkMode ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', darkMode ? '#24172a' : '#4B0A5F');
  }, [darkMode]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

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
    if (!testimonialsPlaying || pauseTestimonialCarousel || reducedMotion) return undefined;

    const reviewTimer = window.setInterval(() => {
      setActiveTestimonial((current) => (current + 1) % testimonials.length);
    }, 4500);

    return () => window.clearInterval(reviewTimer);
  }, [pauseTestimonialCarousel, reducedMotion, testimonialsPlaying]);

  useEffect(() => {
    if (!photosPlaying || pausePhotoCarousel || reducedMotion) return undefined;

    const photoTimer = window.setInterval(() => {
      setActiveServicePhoto((current) => (current + 1) % servicePhotos.length);
    }, 4500);

    return () => window.clearInterval(photoTimer);
  }, [pausePhotoCarousel, photosPlaying, reducedMotion]);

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
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <header className={scrolled ? 'navbar navbar-scrolled' : 'navbar navbar-on-hero'}>
        <div className="container nav-inner">
          <button className="brand" onClick={() => scrollToId('inicio')} aria-label="Voltar ao início">
            <span className="brand-mark"><img src={brandLogoSrc} alt="" /></span>
            <span className="brand-copy"><span className="brand-name"><strong>Yuri</strong><b>Cell</b></span><small>assistência técnica</small></span>
          </button>
          <nav id="primary-navigation" className={menuOpen ? 'nav-links nav-links-open' : 'nav-links'}>
            <button onClick={() => { scrollToId('servicos'); setMenuOpen(false); }}>Serviços</button>
            <button onClick={() => { scrollToId('trabalhos'); setMenuOpen(false); }}>Trabalhos</button>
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

      <main id="conteudo">
        <section className="hero" id="inicio">
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          <div className="container hero-grid">
            <motion.div className="hero-copy" initial={revealInitial} animate="visible" variants={reveal}>
              <div className="hero-status"><span className="dot-live" /> Aberto de segunda a sexta · 08h às 18h</div>
              <h1>Seu celular de volta. <span className="hero-highlight">Sua rotina também.</span></h1>
              <p className="hero-lead">Conserto de celulares e notebooks no José Walter, com diagnóstico claro e orçamento antes de qualquer reparo.</p>
              <div className="hero-actions">
                <a className="button button-primary" href={whatsappUrl()} onClick={(event) => { if (!WHATSAPP_NUMBER) { event.preventDefault(); scrollToId('orcamento'); } }}><WhatsAppIcon size={19} /> Solicitar orçamento <ArrowRight size={17} /></a>
                <button className="button button-ghost" onClick={() => scrollToId('trabalhos')}>Ver consertos realizados <ArrowRight size={17} /></button>
              </div>
              <div className="hero-trust"><div className="avatar-stack"><span>ML</span><span>KA</span><span>AS</span><span>FM</span></div><div><div className="stars"><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /></div><p>4,7 no Google · 7 avaliações</p></div></div>
            </motion.div>
            <motion.div className="hero-visual hero-photo" initial={reducedMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.7, delay: 0.15 }}>
              <img src={`${import.meta.env.BASE_URL}servico-android-tela-1.jpeg`} alt="Celulares com tela danificada e reparada, trabalho realizado pela Yuri Cell" />
              <div className="hero-photo-caption"><span className="hero-photo-check"><Check size={16} /></span><span><b>Tela trocada, aparelho novo de novo</b><small>Samsung Galaxy A02s · reparo de tela</small></span></div>
              <div className="hero-photo-badge"><ShieldCheck size={18} /><span><b>Garantia de 90 dias</b><small>em todos os reparos</small></span></div>
            </motion.div>
          </div>
          <div className="hero-bottom container"><div className="hero-bottom-item"><Check size={16} /> Orçamento sem compromisso</div><div className="hero-bottom-item"><Check size={16} /> Peças de qualidade</div><div className="hero-bottom-item"><Check size={16} /> Atendimento próximo</div></div>
          <section className="marquee-section" aria-label="Categorias de aparelhos atendidos">
            <div className="marquee-track">
              {[0, 1].map((group) => (
                <div className="marquee-group" key={group} aria-hidden={group === 1}>
                  {[...deviceCategories, ...deviceCategories].map((category, index) => (
                    <React.Fragment key={`${category}-${index}`}>
                      <span>{category}</span>
                      <i aria-hidden="true">✦</i>
                    </React.Fragment>
                  ))}
                </div>
              ))}
            </div>
          </section>
        </section>

        <section className="services-section section" id="servicos">
          <div className="container">
            <motion.div className="section-heading" initial={revealInitial} whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={reveal}><div><div className="eyebrow"><span className="eyebrow-line" /> O QUE A GENTE FAZ</div><h2>Seu problema tem solução<span className="accent-dot">.</span></h2></div><p>Do reparo mais simples ao diagnóstico avançado, nossa bancada está pronta para cuidar do seu aparelho.</p></motion.div>
            <div className="service-grid">{services.map((service, index) => <motion.article className={index === 0 ? 'service-card service-card-featured' : 'service-card'} key={service.title} initial={revealInitial} whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={{ ...reveal, visible: { ...reveal.visible, transition: { ...reveal.visible.transition, delay: index * 0.07 } } }}><div className="service-card-header"><div className="service-icon"><service.icon size={23} /></div><span className="service-tag">{service.tag}</span></div><h3>{service.title}</h3><p>{service.text}</p><button onClick={() => scrollToId('orcamento')}>Quero esse serviço <ArrowRight size={15} /></button></motion.article>)}</div>
          </div>
        </section>

        <section className="process-section section" id="como-funciona">
          <div className="container">
            <motion.div className="section-heading" initial={revealInitial} whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal}>
              <div><div className="eyebrow"><span className="eyebrow-line" /> SIMPLES E TRANSPARENTE</div><h2>Do primeiro oi ao aparelho pronto<span className="accent-dot">.</span></h2></div>
              <p>Você acompanha cada etapa e decide com tranquilidade. Nada é feito sem a sua aprovação.</p>
            </motion.div>
            <div className="process-grid">
              <article className="process-card"><span className="process-number">01</span><div className="process-icon"><WhatsAppIcon size={21} /></div><h3>Conte o que aconteceu</h3><p>Chame a equipe no WhatsApp e explique o problema do seu aparelho.</p></article>
              <article className="process-card"><span className="process-number">02</span><div className="process-icon"><Wrench size={21} /></div><h3>Receba o diagnóstico</h3><p>Avaliamos o aparelho e explicamos o serviço, o prazo e o orçamento.</p></article>
              <article className="process-card"><span className="process-number">03</span><div className="process-icon"><Check size={21} /></div><h3>Você aprova. A gente resolve.</h3><p>Só começamos após sua autorização. O reparo tem garantia de até 90 dias.</p></article>
            </div>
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
                    loading="lazy"
                    decoding="async"
                    initial={{ opacity: 0, scale: 1.015 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: reducedMotion ? 0 : 0.55, ease: 'easeInOut' }}
                  />
                </AnimatePresence>
              </div>
              <div className="work-gallery-info" role="group" aria-roledescription="slide" aria-label={`Foto ${activeServicePhoto + 1} de ${servicePhotos.length}`}>
                <span className="work-gallery-count">{String(activeServicePhoto + 1).padStart(2, '0')} / {String(servicePhotos.length).padStart(2, '0')}</span>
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
                <div className="work-gallery-thumbnails" aria-label="Escolher foto do serviço">
                  {servicePhotos.map((photo, index) => (
                    <button
                      key={photo.image}
                      className={index === activeServicePhoto ? 'active' : ''}
                      onClick={() => setActiveServicePhoto(index)}
                      aria-label={`Ver foto ${index + 1}: ${photo.title}`}
                      aria-current={index === activeServicePhoto ? 'true' : undefined}
                    >
                      <img src={`${import.meta.env.BASE_URL}${photo.image}`} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
                <div className="work-gallery-controls">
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
                  <button
                    className="carousel-toggle"
                    onClick={() => setPhotosPlaying((playing) => !playing)}
                    aria-label={photosPlaying ? 'Pausar fotos' : 'Reproduzir fotos'}
                  >
                    {photosPlaying ? <Pause size={17} /> : <Play size={17} />}
                  </button>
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
              <div className="testimonial-controls">
                <div className="control-dots">{testimonials.map((item, index) => <button key={`${item.name}-${index}`} className={index === activeTestimonial ? 'active' : ''} onClick={() => setActiveTestimonial(index)} aria-label={`Ver avaliação ${index + 1}`} aria-current={index === activeTestimonial ? 'true' : undefined} />)}</div>
                <button
                  className="carousel-toggle"
                  onClick={() => setTestimonialsPlaying((playing) => !playing)}
                  aria-label={testimonialsPlaying ? 'Pausar avaliações' : 'Reproduzir avaliações'}
                >
                  {testimonialsPlaying ? <Pause size={15} /> : <Play size={15} />}
                </button>
              </div>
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
                <div className="success-state" role="status" aria-live="polite">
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
                  <button
                    type="button"
                    onClick={() => setActiveFaq(activeFaq === index ? -1 : index)}
                    aria-expanded={activeFaq === index}
                    aria-controls={`faq-answer-${index}`}
                    id={`faq-question-${index}`}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown size={18} />
                  </button>
                  <AnimatePresence initial={false}>
                    {activeFaq === index && (
                      <motion.div
                        className="faq-answer"
                        id={`faq-answer-${index}`}
                        role="region"
                        aria-labelledby={`faq-question-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                      >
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
