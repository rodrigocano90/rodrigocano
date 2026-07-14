import lbRebrand from "@/assets/case-lb-rebrand.jpg";
import lbApp from "@/assets/case-lb-app.jpg";
import ethLatam from "@/assets/case-ethlatam.jpg";
import ethKipu from "@/assets/case-eth-kipu.jpg";

export type CaseStudy = {
  slug: string;
  index: string;
  client: string;
  title: string;
  tagline: string;
  year: string;
  role: string;
  team: string;
  disciplines: string[];
  cover: string;
  coverAlt: string;
  accent: string;
  overview: string[];
  challenge: string;
  approach: string[];
  metrics: { value: string; label: string }[];
  outcomes: string[];
  process: { title: string; text: string }[];
};

export const cases: CaseStudy[] = [
  {
    slug: "lb-finanzas-rebrand",
    index: "01",
    client: "LB Finanzas",
    title: "Un rebranding que escaló de 20K a 135K+ clientes.",
    tagline: "Sistema de marca escalable para una fintech en hípercrecimiento.",
    year: "2022 — 2024",
    role: "Design Manager · Dirección Creativa",
    team: "Equipo interdisciplinario de 10 personas",
    disciplines: ["Brand Strategy", "Visual Identity", "Design System", "Design Ops"],
    cover: lbRebrand,
    coverAlt: "Tarjeta financiera minimal con luz cálida",
    accent: "oklch(0.55 0.18 258)",
    overview: [
      "Dirigí el rebranding completo de LB Finanzas: nueva estrategia, sistema visual y guidelines adoptados en Producto, Marketing, Web, Mobile y Comunicación Corporativa.",
      "El objetivo era pasar de una identidad de startup a una marca financiera capaz de sostener el crecimiento acelerado de la compañía y su expansión a productos retail y corporativos.",
    ],
    challenge:
      "La marca original no podía sostener la velocidad de lanzamiento de nuevos productos ni la diversidad de audiencias (retail, negocios, corporate). Necesitábamos un sistema escalable, consistente y reconocible.",
    approach: [
      "Auditoría de marca y arquitectura de portafolio de productos.",
      "Definición de plataforma estratégica: propósito, promesa, principios y territorio visual.",
      "Construcción de un sistema modular: tipografía, color, iconografía, tratamiento de imagen y patrones.",
      "Rollout coordinado con Producto, Marketing y Comunicación Corporativa.",
    ],
    metrics: [
      { value: "20K → 135K+", label: "Clientes retail" },
      { value: "1.000+", label: "Clientes corporate" },
      { value: "10", label: "Personas lideradas" },
      { value: "40+", label: "Iniciativas cross" },
    ],
    outcomes: [
      "Sistema visual único adoptado por todas las áreas del negocio.",
      "Reducción del tiempo de producción creativa mediante librerías compartidas.",
      "Marca reconocible que soportó el lanzamiento de cuentas, tarjetas, inversiones y wallets cripto.",
    ],
    process: [
      { title: "Discovery", text: "Entrevistas con C-Level, Producto, Marketing y usuarios finales para mapear tensiones y oportunidades." },
      { title: "Estrategia", text: "Definición de posicionamiento y arquitectura de marca para retail, business y corporate." },
      { title: "Sistema", text: "Construcción del sistema visual y componentes base del design system." },
      { title: "Rollout", text: "Implementación coordinada con equipos de Producto, Marketing y Comunicación." },
    ],
  },
  {
    slug: "lb-mobile-app",
    index: "02",
    client: "LB Finanzas",
    title: "Ecosistema digital: App, Web y +130K tarjetas.",
    tagline: "Producto y experiencia para el lanzamiento de la nueva plataforma financiera.",
    year: "2022 — Presente",
    role: "Design Manager · Product Design Lead",
    team: "Design + Producto + Ingeniería",
    disciplines: ["Product Design", "UX/UI", "Design System", "AI Workflows"],
    cover: lbApp,
    coverAlt: "Interfaz de app financiera flotando en luz cálida",
    accent: "oklch(0.62 0.19 42)",
    overview: [
      "Rediseñé la app mobile y la plataforma web para mejorar usabilidad, consistencia y escalabilidad a lo largo del customer journey.",
      "Coordiné el diseño estratégico del lanzamiento de 30.000+ tarjetas Mastercard físicas y 100.000+ virtuales, además de Cuentas en Pesos, USD, Cripto, Business e Inversiones en EE.UU.",
    ],
    challenge:
      "Escalar el equipo, la producción y la calidad simultáneamente, mientras la compañía lanzaba nuevos productos financieros mes a mes.",
    approach: [
      "Rediseño de la arquitectura de información y los flujos críticos de la app.",
      "Consolidación del Design System de producto — librería compartida con Ingeniería.",
      "Implementación de workflows con IA (Midjourney, Firefly, ChatGPT, Claude) que triplicaron la capacidad de producción.",
      "Colaboración cercana con Producto e Ingeniería para asegurar calidad de entrega.",
    ],
    metrics: [
      { value: "30K+", label: "Tarjetas físicas" },
      { value: "100K+", label: "Tarjetas virtuales" },
      { value: "3×", label: "Capacidad de producción" },
      { value: "6+", label: "Productos lanzados" },
    ],
    outcomes: [
      "Experiencia consistente en app y web, con métricas de adopción crecientes.",
      "Design System que aceleró la implementación en Ingeniería.",
      "Cultura de equipo apalancada en IA, aumentando la velocidad sin sacrificar calidad.",
    ],
    process: [
      { title: "Research", text: "Diagnóstico de usabilidad, entrevistas con clientes y análisis de funnels." },
      { title: "System", text: "Consolidación del Design System, tokens y componentes." },
      { title: "Ship", text: "Sprints de diseño y entrega junto a Producto e Ingeniería." },
      { title: "AI Ops", text: "Introducción de workflows con IA y estandarización de procesos creativos." },
    ],
  },
  {
    slug: "ethlatam",
    index: "03",
    client: "ETHLatam",
    title: "Identidad de evento para el ecosistema Web3 de LATAM.",
    tagline: "Diseño de marca y experiencia para una de las conferencias Ethereum más grandes de la región.",
    year: "2022 · 2024",
    role: "Event Brand Designer",
    team: "Stakeholders internacionales · Producción local",
    disciplines: ["Brand", "Event Design", "Motion", "Print & Environmental"],
    cover: ethLatam,
    coverAlt: "Formas cristalinas iridiscentes Web3",
    accent: "oklch(0.65 0.2 20)",
    overview: [
      "Creé una identidad visual cohesiva que fortaleció el reconocimiento antes, durante y después del evento en Buenos Aires, Bogotá y San Pedro Sula.",
      "Gestioné pipeline creativo y co-branding para 5.000+ asistentes del ecosistema Web3 y 25+ sponsors enterprise internacionales.",
    ],
    challenge:
      "Diseñar una identidad reconocible y adaptable para múltiples ciudades, contextos y sponsors, con tiempos de producción ajustados.",
    approach: [
      "Sistema visual modular que soporta co-branding con 25+ sponsors sin perder identidad.",
      "Kit de piezas cross-canal: digital, print y ambiental.",
      "Producción de 200+ activos manteniendo consistencia en cada touchpoint.",
      "Coordinación remota con stakeholders internacionales bajo timelines ajustados.",
    ],
    metrics: [
      { value: "5.000+", label: "Asistentes" },
      { value: "25+", label: "Sponsors internacionales" },
      { value: "200+", label: "Piezas creativas" },
      { value: "3", label: "Ciudades / ediciones" },
    ],
    outcomes: [
      "Mayor visibilidad y consistencia de la marca del evento en toda LATAM.",
      "Sponsors satisfechos gracias al co-branding de alta calidad.",
      "Ejecución exitosa dentro de tiempos y presupuestos ajustados.",
    ],
    process: [
      { title: "Concept", text: "Exploración conceptual y definición del territorio visual." },
      { title: "System", text: "Sistema modular escalable a múltiples formatos y ciudades." },
      { title: "Production", text: "Producción de 200+ piezas digitales, print y ambientales." },
      { title: "Live", text: "Soporte creativo durante el evento y post-evento." },
    ],
  },
  {
    slug: "eth-kipu",
    index: "04",
    client: "ETH Kipu",
    title: "Experiencia web para educación blockchain.",
    tagline: "Diseño digital para iniciativas educativas del ecosistema Ethereum.",
    year: "2024",
    role: "Web & UX/UI Designer",
    team: "Product + Engineering",
    disciplines: ["UX/UI", "Web Design", "Design System", "Responsive"],
    cover: ethKipu,
    coverAlt: "Capas de vidrio traslúcido en luz suave",
    accent: "oklch(0.62 0.15 210)",
    overview: [
      "Diseñé experiencias digitales que soportan la misión educativa de ETH Kipu en el ecosistema Ethereum LATAM.",
      "Prioricé claridad, jerarquía y accesibilidad para audiencias que se acercan a blockchain por primera vez.",
    ],
    challenge:
      "Comunicar contenido técnico complejo a audiencias mixtas — desde newcomers hasta developers — sin sacrificar densidad de información.",
    approach: [
      "Arquitectura de información e navegación intuitiva.",
      "Sistema de componentes UI reutilizables que redujeron el esfuerzo de diseño futuro.",
      "Diseño responsive priorizando accesibilidad y performance.",
      "Colaboración cercana con desarrolladores para acelerar la implementación.",
    ],
    metrics: [
      { value: "100%", label: "Cobertura responsive" },
      { value: "A11y", label: "Contraste y foco" },
      { value: "1", label: "Sistema UI reutilizable" },
      { value: "↓", label: "Tiempo de implementación" },
    ],
    outcomes: [
      "Mejora significativa de la usabilidad y accesibilidad del producto.",
      "Librería UI que aceleró entregas posteriores.",
      "Delivery ágil gracias a colaboración con Ingeniería.",
    ],
    process: [
      { title: "IA", text: "Arquitectura de información basada en journeys educativos." },
      { title: "UI", text: "Sistema de componentes reutilizable y responsive." },
      { title: "Dev", text: "Handoff cercano con Ingeniería y refinamiento continuo." },
      { title: "Ship", text: "Iteraciones basadas en feedback real de usuarios." },
    ],
  },
];

export const getCase = (slug: string) => cases.find((c) => c.slug === slug);