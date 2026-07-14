import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Sparkles,
  Users,
  Rocket,
  Layers,
  Wrench,
  Building2,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import { cases } from "@/data/cases";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <Hero />
      <Marquee />
      <Work />
      <About />
      <Experience />
      <Contact />
      <SiteFooter />
    </div>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="relative overflow-hidden pt-24 pb-20 md:pt-40 md:pb-32">
      <motion.div style={{ y, opacity }} className="mx-auto max-w-6xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 text-[13px] uppercase tracking-[0.18em] text-muted-foreground mb-6"
        >
          <MapPin size={14} strokeWidth={1.6} />
          Brand & Design Leader · Rosario, Argentina
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(2.75rem,8vw,6.5rem)] leading-[1.02] tracking-tight max-w-5xl mx-auto"
        >
          Diseño con propósito.
          <br />
          Impacto medible.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          Soy <span className="text-foreground">Rodrigo Cano</span>. 12+ años liderando equipos de Brand,
          Product Design, UX/UI y Marketing en fintech, tecnología y eventos internacionales.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground h-11 px-6 text-[14px] font-medium hover:opacity-90 transition-opacity"
          >
            Ver casos de estudio
            <ArrowDown size={16} strokeWidth={2} />
          </a>
          <a
            href="mailto:rodrigocano.dg@gmail.com"
            className="inline-flex items-center gap-2 rounded-full border border-border h-11 px-6 text-[14px] font-medium hover:bg-surface transition-colors"
          >
            <Mail size={16} strokeWidth={1.8} />
            Trabajemos juntos
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Marquee() {
  const stats: { icon: typeof Sparkles; n: string; l: string }[] = [
    { icon: Sparkles, n: "12+", l: "Años de experiencia" },
    { icon: Users, n: "250K+", l: "Usuarios impactados" },
    { icon: Users, n: "10", l: "Personas lideradas" },
    { icon: Rocket, n: "40+", l: "Iniciativas estratégicas" },
  ];
  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map(({ icon: Icon, n, l }, i) => (
          <Reveal key={l} delay={i * 0.08} className="text-center">
            <Icon size={18} strokeWidth={1.6} className="mx-auto text-muted-foreground mb-3" />
            <div className="font-display text-4xl md:text-5xl tracking-tight">{n}</div>
            <div className="mt-2 text-[13px] text-muted-foreground">{l}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Work() {
  // Emphasis: large cards for indices 0 (LB Rebrand) and 2 (ETH Latam).
  const largeIndexes = new Set([0, 2]);
  return (
    <section id="work" className="py-24 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-3xl mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2 text-[13px] uppercase tracking-[0.18em] text-muted-foreground mb-4">
            <Briefcase size={14} strokeWidth={1.6} />
            Casos de estudio
          </div>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.05] tracking-tight">
            Cuatro proyectos que definieron
            <br />
            mi forma de liderar diseño.
          </h2>
        </Reveal>

        <div className="grid gap-6 md:gap-8 md:grid-cols-2">
          {cases.map((c, i) => (
            <CaseCard key={c.slug} data={c} large={largeIndexes.has(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseCard({ data, large }: { data: (typeof cases)[number]; large: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={large ? "md:col-span-2" : ""}
    >
      <Link
        to="/work/$slug"
        params={{ slug: data.slug }}
        className="group block rounded-3xl bg-surface overflow-hidden border border-border hover:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.15)] transition-all duration-500"
      >
        <div className={`relative overflow-hidden ${large ? "aspect-[21/9]" : "aspect-[16/10]"}`}>
          <motion.img
            src={data.cover}
            alt={data.coverAlt}
            width={1600}
            height={1200}
            loading="lazy"
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
          <div className="absolute top-4 left-4 rounded-full bg-background/85 backdrop-blur px-3 h-7 flex items-center text-[12px] font-medium tracking-wide">
            {data.index} · {data.client}
          </div>
        </div>
        <div className="p-8 md:p-10">
          <div className="flex flex-wrap items-center gap-2 text-[12px] text-muted-foreground mb-4">
            {data.disciplines.slice(0, 3).map((d) => (
              <span key={d} className="rounded-full border border-border px-2.5 py-0.5">
                {d}
              </span>
            ))}
            <span className="ml-auto">{data.year}</span>
          </div>
          <h3 className={`font-display leading-tight tracking-tight ${large ? "text-3xl md:text-[36px]" : "text-2xl md:text-[26px]"}`}>
            {data.title}
          </h3>
          <p className="mt-3 text-[15px] text-muted-foreground leading-relaxed">
            {data.tagline}
          </p>
          <div className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-accent">
            Ver caso
            <ArrowUpRight size={16} strokeWidth={2} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function About() {
  return (
    <section id="about" className="border-t border-border py-24 md:py-40 bg-surface">
      <div className="mx-auto max-w-6xl px-6 grid gap-14 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <div className="inline-flex items-center gap-2 text-[13px] uppercase tracking-[0.18em] text-muted-foreground mb-4">
            <Sparkles size={14} strokeWidth={1.6} />
            Sobre mí
          </div>
          <h2 className="font-display text-4xl md:text-5xl leading-[1.05] tracking-tight">
            Diseño como función estratégica del negocio.
          </h2>
        </Reveal>
        <div className="md:col-span-6 md:col-start-7 space-y-6 text-[17px] leading-relaxed text-muted-foreground">
          <Reveal>
            <p>
              Trabajo en la intersección entre estrategia, marca y producto. Construyo equipos creativos de alto rendimiento,
              introduzco workflows con IA y posiciono al diseño como una función de negocio medible.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p>
              He gestionado organizaciones de hasta <span className="text-foreground">10 profesionales</span>,
              liderado hiring, mentoría, presupuestos departamentales y entregado{" "}
              <span className="text-foreground">40+ iniciativas estratégicas</span> para productos que sirven a
              más de <span className="text-foreground">250.000 usuarios</span>.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="pt-6 grid grid-cols-2 gap-6 text-[14px]">
              <div>
                <div className="inline-flex items-center gap-2 text-muted-foreground mb-3">
                  <Layers size={14} strokeWidth={1.6} /> Expertise
                </div>
                <ul className="space-y-1 text-foreground">
                  <li>Brand Strategy</li>
                  <li>Product Design</li>
                  <li>Design Systems</li>
                  <li>Creative Direction</li>
                  <li>AI Workflows</li>
                </ul>
              </div>
              <div>
                <div className="inline-flex items-center gap-2 text-muted-foreground mb-3">
                  <Wrench size={14} strokeWidth={1.6} /> Herramientas
                </div>
                <ul className="space-y-1 text-foreground">
                  <li>Figma · FigJam</li>
                  <li>Adobe CC</li>
                  <li>Notion · Jira</li>
                  <li>Webflow</li>
                  <li>Midjourney · Claude</li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

type Job = {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
};

const jobs: Job[] = [
  {
    role: "Design Manager",
    company: "LB Finanzas",
    period: "2022 — Presente",
    location: "Rosario, AR",
    summary:
      "Lidero la organización de Diseño en Brand, Product, UX/UI y Marketing. La compañía creció de 20K a 135K+ clientes retail y 1.000+ corporate durante mi gestión.",
  },
  {
    role: "Event Brand Designer",
    company: "ETHLatam",
    period: "2022 · 2024",
    location: "BA · Bogotá · SPS",
    summary:
      "Identidad visual y experiencia de evento para 5.000+ asistentes Web3 y 25+ sponsors internacionales.",
  },
  {
    role: "Web & UX/UI Designer",
    company: "ETH Kipu",
    period: "2024",
    location: "Buenos Aires, AR",
    summary:
      "Experiencias digitales para iniciativas educativas del ecosistema blockchain.",
  },
  {
    role: "Visual Designer",
    company: "LB Finanzas",
    period: "2021 — 2022",
    location: "Rosario, AR",
    summary:
      "Primer Brand Visual Designer de la compañía. Bases visuales y assets para Producto, Marketing y Growth.",
  },
  {
    role: "Art Director",
    company: "Alma Comunicación",
    period: "2018 — 2021",
    location: "Rosario, AR",
    summary:
      "Dirigí equipos creativos entregando branding y comunicación para hasta 10 cuentas simultáneas.",
  },
  {
    role: "Graphic Designer",
    company: "Alma Comunicación",
    period: "2018",
    location: "Rosario, AR",
    summary:
      "Branding, publicidad y comunicación digital para clientes de múltiples industrias.",
  },
];

function Experience() {
  return (
    <section id="experience" className="py-24 md:py-40 border-t border-border">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 text-[13px] uppercase tracking-[0.18em] text-muted-foreground mb-4">
            <Building2 size={14} strokeWidth={1.6} />
            Trayectoria
          </div>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.05] tracking-tight">
            Experiencia laboral.
          </h2>
          <p className="mt-6 text-[17px] text-muted-foreground max-w-2xl leading-relaxed">
            De la agencia creativa al liderazgo de diseño en fintech y Web3. Un resumen de los últimos 12 años.
          </p>
        </Reveal>

        <ol className="border-t border-border">
          {jobs.map((job, i) => (
            <motion.li
              key={`${job.company}-${job.period}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group grid gap-4 md:grid-cols-12 items-start border-b border-border py-8 md:py-10 hover:bg-surface transition-colors"
            >
              <div className="md:col-span-3 flex md:flex-col justify-between md:justify-start gap-2">
                <div className="text-[14px] text-foreground font-medium">{job.period}</div>
                <div className="text-[13px] text-muted-foreground">{job.location}</div>
              </div>
              <div className="md:col-span-8">
                <div className="flex items-baseline justify-between gap-4 flex-wrap">
                  <h3 className="font-display text-2xl md:text-[28px] leading-tight tracking-tight">
                    {job.role}
                    <span className="text-muted-foreground"> · </span>
                    <span>{job.company}</span>
                  </h3>
                </div>
                <p className="mt-3 text-[15px] md:text-[16px] text-muted-foreground leading-relaxed max-w-3xl">
                  {job.summary}
                </p>
              </div>
              <div className="md:col-span-1 md:justify-self-end self-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight size={18} strokeWidth={1.6} className="text-muted-foreground" />
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24 md:py-40 bg-surface border-t border-border">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <Reveal>
          <div className="inline-flex items-center gap-2 text-[13px] uppercase tracking-[0.18em] text-muted-foreground mb-6">
            <Mail size={14} strokeWidth={1.6} />
            Contacto
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-[clamp(2.5rem,7vw,5.5rem)] leading-[1.02] tracking-tight max-w-4xl mx-auto">
            ¿Construimos algo memorable?
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
            Disponible para roles de liderazgo en diseño, dirección creativa y consultoría estratégica.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:rodrigocano.dg@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground h-12 px-7 text-[15px] font-medium hover:opacity-90 transition-opacity"
            >
              <Mail size={16} strokeWidth={1.8} />
              rodrigocano.dg@gmail.com
            </a>
            <a
              href="tel:+5493413245313"
              className="inline-flex items-center gap-2 rounded-full border border-border h-12 px-7 text-[15px] font-medium hover:bg-background transition-colors"
            >
              <Phone size={16} strokeWidth={1.8} />
              +54 9 341 324 5313
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}