import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { cases, getCase } from "@/data/cases";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const data = getCase(params.slug);
    if (!data) throw notFound();
    return { data };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Caso no encontrado — Rodrigo Cano" }, { name: "robots", content: "noindex" }] };
    }
    const { data } = loaderData;
    const title = `${data.client} — ${data.tagline} · Rodrigo Cano`;
    return {
      meta: [
        { title },
        { name: "description", content: data.tagline },
        { property: "og:title", content: title },
        { property: "og:description", content: data.tagline },
      ],
    };
  },
  component: CaseDetail,
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="font-display text-6xl mb-4">404</div>
        <p className="text-muted-foreground mb-6">Este caso no existe.</p>
        <Link to="/" className="text-accent hover:underline">Volver al inicio</Link>
      </div>
    </div>
  ),
});

function CaseDetail() {
  const loaderData = Route.useLoaderData() as { data: (typeof cases)[number] };
  const { data } = loaderData;
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  const next = cases[(cases.findIndex((c) => c.slug === data.slug) + 1) % cases.length];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />

      {/* Header */}
      <section className="mx-auto max-w-6xl px-6 pt-16 md:pt-24 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-[13px] text-muted-foreground mb-6"
        >
          <Link to="/" className="hover:text-foreground transition-colors">← Trabajo</Link>
          <span className="mx-2 opacity-40">/</span>
          <span>{data.index} · {data.client}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(2.25rem,6vw,5rem)] leading-[1.02] tracking-tight max-w-5xl"
        >
          {data.title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mt-6 text-xl text-muted-foreground max-w-3xl leading-relaxed"
        >
          {data.tagline}
        </motion.p>
      </section>

      {/* Hero image */}
      <section ref={heroRef} className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6">
          <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden bg-surface">
            <motion.img
              src={data.cover}
              alt={data.coverAlt}
              width={1600}
              height={1200}
              style={{ scale, y }}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Meta strip */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid gap-8 md:grid-cols-4 border-t border-border pt-10">
          {[
            ["Cliente", data.client],
            ["Año", data.year],
            ["Rol", data.role],
            ["Equipo", data.team],
          ].map(([k, v]) => (
            <Reveal key={k}>
              <div className="text-[12px] uppercase tracking-widest text-muted-foreground mb-2">{k}</div>
              <div className="text-[15px] text-foreground">{v}</div>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {data.disciplines.map((d) => (
            <span key={d} className="rounded-full border border-border px-3 py-1 text-[13px] text-muted-foreground">
              {d}
            </span>
          ))}
        </div>
      </section>

      {/* Overview */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24 grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <div className="text-[12px] uppercase tracking-widest text-muted-foreground mb-3">Overview</div>
          <h2 className="font-display text-3xl md:text-4xl leading-tight tracking-tight">
            El contexto y la oportunidad.
          </h2>
        </Reveal>
        <div className="md:col-span-7 md:col-start-6 space-y-5 text-[17px] leading-relaxed text-muted-foreground">
          {data.overview.map((p, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Metrics */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {data.metrics.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.08}>
              <div className="font-display text-4xl md:text-5xl tracking-tight text-foreground">{m.value}</div>
              <div className="mt-2 text-[13px] text-muted-foreground">{m.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Challenge */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28 grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <div className="text-[12px] uppercase tracking-widest text-muted-foreground mb-3">Desafío</div>
          <h2 className="font-display text-3xl md:text-4xl leading-tight tracking-tight">
            El problema a resolver.
          </h2>
        </Reveal>
        <Reveal className="md:col-span-7 md:col-start-6" delay={0.1}>
          <p className="text-2xl md:text-3xl font-display leading-tight tracking-tight text-foreground">
            "{data.challenge}"
          </p>
        </Reveal>
      </section>

      {/* Approach */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28 border-t border-border grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <div className="text-[12px] uppercase tracking-widest text-muted-foreground mb-3">Enfoque</div>
          <h2 className="font-display text-3xl md:text-4xl leading-tight tracking-tight">
            Cómo lo abordé.
          </h2>
        </Reveal>
        <ul className="md:col-span-7 md:col-start-6 space-y-4">
          {data.approach.map((a, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <li className="flex gap-4 border-b border-border pb-4">
                <span className="text-[13px] text-muted-foreground font-mono w-8 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[17px] leading-relaxed text-foreground">{a}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Process timeline */}
      <section className="bg-surface border-y border-border">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Reveal className="max-w-2xl mb-14">
            <div className="text-[12px] uppercase tracking-widest text-muted-foreground mb-3">Proceso</div>
            <h2 className="font-display text-3xl md:text-4xl leading-tight tracking-tight">
              De la investigación al delivery.
            </h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-4">
            {data.process.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1}>
                <div className="rounded-2xl bg-background border border-border p-6 h-full">
                  <div className="text-[12px] text-muted-foreground mb-4">Fase {String(i + 1).padStart(2, "0")}</div>
                  <div className="font-display text-xl mb-3">{p.title}</div>
                  <p className="text-[14px] leading-relaxed text-muted-foreground">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28 grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <div className="text-[12px] uppercase tracking-widest text-muted-foreground mb-3">Resultados</div>
          <h2 className="font-display text-3xl md:text-4xl leading-tight tracking-tight">
            Impacto entregado.
          </h2>
        </Reveal>
        <ul className="md:col-span-7 md:col-start-6 space-y-4">
          {data.outcomes.map((o, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <li className="flex gap-4">
                <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span className="text-[17px] leading-relaxed text-foreground">{o}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Next case */}
      <section className="border-t border-border">
        <Link
          to="/work/$slug"
          params={{ slug: next.slug }}
          className="group block bg-surface hover:bg-surface-2 transition-colors"
        >
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28 flex flex-wrap items-center justify-between gap-8">
            <div>
              <div className="text-[12px] uppercase tracking-widest text-muted-foreground mb-3">Próximo caso</div>
              <div className="font-display text-3xl md:text-5xl leading-tight tracking-tight">
                {next.client} · <span className="text-muted-foreground">{next.tagline}</span>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground h-12 px-6 text-[14px] font-medium">
              Ver caso
              <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
            </div>
          </div>
        </Link>
      </section>

      <SiteFooter />
    </div>
  );
}