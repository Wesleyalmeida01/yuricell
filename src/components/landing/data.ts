import {
  BadgeCheck,
  BatteryCharging,
  CircleCheck,
  Laptop,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles,
  Smartphone,
  Wrench,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import business from "@/data/business.json";

export interface NavigationItem {
  id: string;
  label: string;
}

export interface Service {
  icon: LucideIcon;
  tag: string;
  title: string;
  text: string;
}

export interface Benefit {
  icon: LucideIcon;
  title: string;
  text: string;
}

export interface Testimonial {
  name: string;
  detail: string;
  text: string;
  initials: string;
  source: "google" | "unverified";
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ServicePhoto {
  image: string;
  title: string;
  service: string;
  alt: string;
}

export const INSTAGRAM_URL = business.instagramUrl;
export const WHATSAPP_NUMBER = business.telephone.replace(/\D/g, "");
export const GOOGLE_MAPS_URL = business.location.googleMapsUrl;

export function publicAssetUrl(fileName: string) {
  return `${import.meta.env.BASE_URL}${fileName}`;
}

export const navItems: NavigationItem[] = [
  { id: "servicos", label: "Serviços" },
  { id: "trabalhos", label: "Trabalhos" },
  { id: "diferenciais", label: "Por que nós" },
  { id: "depoimentos", label: "Avaliações" },
  { id: "duvidas", label: "Dúvidas" },
];

export function whatsappUrl(message = "Olá, Yuri Cell! Gostaria de solicitar um orçamento.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const services: Service[] = [
  {
    icon: Smartphone,
    tag: "Mais procurado",
    title: "Troca de tela",
    text: "Tela quebrada, manchada ou sem toque? Devolvemos a nitidez e a sensibilidade do seu aparelho.",
  },
  {
    icon: BatteryCharging,
    tag: "Energia de volta",
    title: "Conector de carga",
    text: "Seu celular só carrega em uma posição? Fazemos a troca do conector com precisão.",
  },
  {
    icon: Sparkles,
    tag: "Recuperação",
    title: "Banho químico",
    text: "Seu aparelho molhou? A limpeza técnica reduz a oxidação e ajuda a recuperar a placa.",
  },
  {
    icon: Wrench,
    tag: "Alta complexidade",
    title: "Reparo em placa",
    text: "Diagnóstico de bancada para falhas que exigem microscópio, experiência e cuidado.",
  },
  {
    icon: Laptop,
    tag: "Software",
    title: "Formatação de computadores",
    text: "Reinstalação e configuração do sistema para deixar seu computador pronto para uso.",
  },
  {
    icon: ShieldCheck,
    tag: "Cuidado e durabilidade",
    title: "Manutenção preventiva",
    text: "Limpeza interna e revisão para ajudar a evitar superaquecimento e falhas.",
  },
  {
    icon: Zap,
    tag: "Mais desempenho",
    title: "Upgrade de notebooks e desktops",
    text: "Instalação de SSD ou expansão de memória, conforme a compatibilidade do equipamento.",
  },
  {
    icon: MonitorSmartphone,
    tag: "PC sob medida",
    title: "Montagem de equipamento",
    text: "Montagem e configuração de computadores conforme os componentes e o uso desejado.",
  },
];

export const benefits: Benefit[] = [
  {
    icon: Zap,
    title: "Agilidade de verdade",
    text: "Diagnóstico claro e prazo combinado desde o primeiro atendimento.",
  },
  {
    icon: BadgeCheck,
    title: "Peças de qualidade",
    text: "Componentes selecionados e serviço feito para durar.",
  },
  {
    icon: ShieldCheck,
    title: "90 dias de garantia",
    text: "Seu reparo protegido para você ficar tranquilo depois da entrega.",
  },
  {
    icon: CircleCheck,
    title: "Orçamento gratuito",
    text: "Você aprova o serviço antes de qualquer reparo.",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "wesley Almeida",
    detail: "Avaliação escrita no Google",
    text: "Deixei meu notebook para ser realizado upgrade e formatação do equipamento, cuidado e atenção com cliente são prioridade, meu equipamento ficou muito bom, muito obrigado!!",
    initials: "WA",
    source: "google",
  },
  {
    name: "Marcel Lopes",
    detail: "Avaliação escrita no Google",
    text: "Profissional excelente, atencioso e capaz de lidar com qualquer problema que possa surgir com seu celular!",
    initials: "ML",
    source: "google",
  },
  {
    name: "Keke Almeida",
    detail: "Avaliação escrita no Google",
    text: "Confiança e qualidade, com uma equipe de trabalho habilidosa. Sem falar no atendimento diferenciado.",
    initials: "KA",
    source: "google",
  },
  {
    name: "Apolonia Souza",
    detail: "Avaliação escrita no Google",
    text: "Excelente atendimento, com grande variedade de opções. Recomendo muito.",
    initials: "AS",
    source: "google",
  },
  {
    name: "Ana Beatriz",
    detail: "Avaliação neutra",
    text: "Atendimento claro, com explicação sobre o problema e opções antes da realização do serviço.",
    initials: "AB",
    source: "unverified",
  },
  {
    name: "Fernando Marcos",
    detail: "Avaliação neutra",
    text: "Equipe atenciosa e demonstração de cuidado com o aparelho durante o diagnóstico.",
    initials: "FM",
    source: "unverified",
  },
  {
    name: "Isabel Fernandes",
    detail: "Avaliação neutra",
    text: "O processo foi organizado, com comunicação sobre o prazo e o orçamento antes do conserto.",
    initials: "IF",
    source: "unverified",
  },
  {
    name: "Carlos Mendes",
    detail: "Avaliação neutra",
    text: "Suporte próximo e orientação objetiva para encontrar a melhor solução para o aparelho.",
    initials: "CM",
    source: "unverified",
  },
];

export const faqs: FAQ[] = [
  {
    question: "Qual é o prazo para o conserto?",
    answer:
      "O prazo varia conforme o diagnóstico e a disponibilidade das peças. Após avaliar o aparelho, informaremos uma previsão antes de iniciar o serviço.",
  },
  {
    question: "Qual é o prazo de garantia dos serviços?",
    answer:
      "Os reparos contam com garantia de até 90 dias, conforme o serviço realizado e as condições apresentadas no orçamento.",
  },
  {
    question: "É necessário agendar o atendimento?",
    answer:
      "O agendamento não é obrigatório. Para confirmar a disponibilidade ou esclarecer dúvidas antes de ir à loja, entre em contato pelo WhatsApp.",
  },
  {
    question: "O orçamento é gratuito?",
    answer:
      "Sim. A avaliação inicial e o orçamento são gratuitos e sem compromisso. O serviço só será realizado após sua aprovação.",
  },
];

export const deviceCategories = [
  "CELULARES",
  "NOTEBOOKS",
  "TABLETS",
  "SMARTWATCHES",
  "DESKTOPS",
] as const;

export const servicePhotos: ServicePhoto[] = [
  {
    image: publicAssetUrl("servico-android-tela-1.jpeg"),
    title: "Samsung Galaxy A02s",
    service: "Reparo de tela",
    alt: "Smartphone Android com tela danificada ao lado de outro aparelho com a tela funcionando",
  },
  {
    image: publicAssetUrl("servico-android-tela-2.jpeg"),
    title: "Motorola Moto E7",
    service: "Reparo de tela",
    alt: "Dois smartphones Android: um em funcionamento e outro com a tela quebrada",
  },
  {
    image: publicAssetUrl("servico-iphone.jpeg"),
    title: "iPhone 6s",
    service: "Manutenção interna",
    alt: "iPhone com botão Home e componentes internos removidos para manutenção",
  },
  {
    image: publicAssetUrl("servico-nokia.jpeg"),
    title: "Nokia K22",
    service: "Manutenção de bateria",
    alt: "Celular Nokia aberto para manutenção, com a bateria removida",
  },
];
