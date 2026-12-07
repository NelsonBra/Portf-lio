import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";

import { AnimatedSection } from "@/components/common/animated-section";
import { AnimatedText } from "@/components/common/animated-text";
import { ClientPageWrapper } from "@/components/common/client-page-wrapper";
import { Icons } from "@/components/common/icons";
import { SectionHeading } from "@/components/common/section-heading";
import { buttonVariants } from "@/components/ui/button";
import ChipContainer from "@/components/ui/chip-container";
import { careerExperiences } from "@/config/career";
import { featuredExperiences } from "@/config/experience";
import { pagesConfig } from "@/config/pages";
import {
  certifications,
  education,
  profile,
  services,
  skillGroups,
  stats,
} from "@/config/profile";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import Nelson from "@/public/Nelson.jpg";
import NelsonPerfil from "@/public/nelson-perfil.jpg";

export const metadata: Metadata = {
  title: `${siteConfig.authorName} — Engenheiro Informático & Desenvolvedor Full-Stack`,
  description: pagesConfig.home.metadata.description,
  alternates: {
    canonical: siteConfig.url,
  },
};

const serviceIcons = {
  code: Icons.code,
  workflow: Icons.workflow,
  crm: Icons.target,
};

const yearRange = (start: Date, end: Date | "Present") =>
  `${start.getFullYear()} — ${end === "Present" ? "Atual" : end.getFullYear()}`;

export default function IndexPage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.fullName,
    url: siteConfig.url,
    image: siteConfig.profileImage,
    jobTitle: "Engenheiro Informático · Desenvolvedor Full-Stack",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Luanda",
      addressCountry: "AO",
    },
    sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
  };

  const project = featuredExperiences[0];

  return (
    <ClientPageWrapper>
      <Script
        id="schema-person"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      {/* ───────────── HERO ───────────── */}
      <section className="relative overflow-hidden">
        <div className="bg-grid mask-fade pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -top-40 right-0 h-[32rem] w-[32rem] rounded-full bg-primary/20 blur-[120px]" />

        <div className="container relative grid grid-cols-1 items-center gap-14 pb-20 pt-14 md:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:pb-28">
          <div className="space-y-8">
            <AnimatedText delay={0.1}>
              <span className="inline-flex items-center gap-2 rounded-full border bg-background/60 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Disponível para novos projetos · {siteConfig.location}
              </span>
            </AnimatedText>

            <AnimatedText
              as="h1"
              delay={0.2}
              className="font-heading text-5xl leading-[1.05] tracking-wide sm:text-6xl lg:text-7xl"
            >
              Nelson Bravo
              <span className="mt-3 block text-3xl text-muted-foreground sm:text-4xl lg:text-[2.75rem]">
                Full-Stack &{" "}
                <span className="text-gradient">Automação</span>
              </span>
            </AnimatedText>

            <AnimatedText
              as="p"
              delay={0.35}
              className="max-w-xl text-lg leading-relaxed text-muted-foreground"
            >
              {profile.headline} Engenheiro Informático com mais de 5 anos a
              criar aplicações com React, Next.js e Node.js — e a ligar CRMs e
              processos com n8n.
            </AnimatedText>

            <AnimatedText delay={0.5} className="flex flex-wrap gap-3">
              <Link
                href="/experience"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-12 rounded-full px-7"
                )}
              >
                Ver projetos <Icons.arrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href={siteConfig.resumePath}
                target="_blank"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-12 rounded-full px-7"
                )}
              >
                <Icons.download className="mr-2 h-4 w-4" /> Descarregar CV
              </Link>
            </AnimatedText>

            <AnimatedText
              delay={0.65}
              className="flex items-center gap-5 pt-2 text-muted-foreground"
            >
              <Link
                href={siteConfig.links.github}
                target="_blank"
                aria-label="GitHub"
                className="transition-colors hover:text-primary"
              >
                <Icons.gitHub className="h-5 w-5" />
              </Link>
              <Link
                href={siteConfig.links.linkedin}
                target="_blank"
                aria-label="LinkedIn"
                className="transition-colors hover:text-primary"
              >
                <Icons.linkedin className="h-5 w-5" />
              </Link>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Email"
                className="transition-colors hover:text-primary"
              >
                <Icons.mail className="h-5 w-5" />
              </a>
              <span className="hidden h-px w-10 bg-border sm:inline-block" />
              <span className="hidden text-sm sm:inline">
                {siteConfig.email}
              </span>
            </AnimatedText>
          </div>

          <AnimatedSection delay={0.3} className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-3 rounded-[2.25rem] border border-primary/30" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border bg-muted shadow-2xl shadow-primary/10">
              <Image
                src={NelsonPerfil}
                alt="Nelson Bravo — Engenheiro Informático"
                fill
                priority
                sizes="(min-width: 1024px) 28rem, 90vw"
                className="object-cover object-top"
                placeholder="blur"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="font-heading text-xl tracking-wide">
                  {siteConfig.fullName}
                </p>
                <p className="text-sm text-white/75">Engenheiro Informático</p>
              </div>
            </div>

            <div className="glass absolute -left-6 top-10 hidden rounded-2xl border px-4 py-3 shadow-xl sm:block">
              <p className="font-heading text-2xl text-primary">5+</p>
              <p className="text-xs text-muted-foreground">anos de experiência</p>
            </div>
            <div className="glass absolute -right-5 bottom-24 hidden items-center gap-3 rounded-2xl border px-4 py-3 shadow-xl sm:flex">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <Icons.workflow className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold">n8n · Pipedrive</p>
                <p className="text-xs text-muted-foreground">Automação & CRM</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ───────────── STATS ───────────── */}
      <section className="border-y bg-muted/40">
        <div className="container grid grid-cols-2 divide-x divide-border md:grid-cols-4">
          {stats.map((s, i) => (
            <AnimatedSection
              key={s.label}
              delay={0.08 * i}
              className={cn(
                "px-4 py-8 text-center",
                i >= 2 && "border-t md:border-t-0"
              )}
            >
              <p className="font-heading text-4xl text-primary md:text-5xl">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ───────────── ABOUT + SERVICES ───────────── */}
      <section id="sobre" className="container py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <AnimatedSection>
            <SectionHeading
              eyebrow="Sobre mim"
              title="Tecnologia ao serviço de resultados reais."
            />
            <p className="mt-6 leading-relaxed text-muted-foreground">
              {profile.summary}
            </p>
            <Link
              href="/career"
              className="mt-6 inline-flex items-center text-sm font-medium text-primary hover:underline"
            >
              Conhecer o meu percurso
              <Icons.arrowRight className="ml-2 h-4 w-4" />
            </Link>
            <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-3xl border bg-muted">
              <Image
                src={Nelson}
                alt="Nelson Bravo a trabalhar"
                fill
                sizes="(min-width: 1024px) 36rem, 90vw"
                className="object-cover object-[50%_45%]"
                placeholder="blur"
              />
            </div>
          </AnimatedSection>

          <div className="grid gap-4">
            {services.map((service, i) => {
              const Icon = serviceIcons[service.icon];
              return (
                <AnimatedSection
                  key={service.title}
                  delay={0.1 * i}
                  direction="left"
                  className="card-hover flex gap-5 rounded-2xl border bg-card p-6"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="space-y-2">
                    <h3 className="font-heading text-xl tracking-wide">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                    <ChipContainer textArr={[...service.tags]} />
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────── FEATURED PROJECT ───────────── */}
      {project && (
        <section id="projetos" className="relative overflow-hidden bg-muted/40 py-24">
          <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
          <div className="container relative">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                eyebrow="Projeto em destaque"
                title={project.companyName}
                description={project.shortDescription}
              />
              <Link
                href="/experience"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "shrink-0 rounded-full"
                )}
              >
                Todos os projetos <Icons.arrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            <AnimatedSection className="mt-12">
              <Link
                href={`/experience/${project.id}`}
                className="group relative block overflow-hidden rounded-3xl border bg-card p-3 shadow-2xl shadow-primary/5"
              >
                <div className={cn("relative aspect-[3/2] overflow-hidden rounded-2xl", project.coverBg ?? "bg-white")}>
                  <Image
                    src={project.coverImg}
                    alt={`${project.companyName} — capturas de ecrã`}
                    fill
                    sizes="(min-width: 1280px) 1200px, 100vw"
                    className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>
              </Link>
            </AnimatedSection>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {project.descriptionDetails.bullets.slice(0, 3).map((b, i) => (
                <AnimatedSection
                  key={b}
                  delay={0.1 * i}
                  className="flex gap-3 rounded-2xl border bg-card p-5"
                >
                  <Icons.check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {b}
                  </p>
                </AnimatedSection>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ChipContainer textArr={project.techStack} />
              <Link
                href={`/experience/${project.id}`}
                className="inline-flex items-center text-sm font-medium text-primary hover:underline"
              >
                Ver estudo de caso <Icons.arrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ───────────── EXPERIENCE ───────────── */}
      <section id="experiencia" className="container py-24">
        <SectionHeading
          eyebrow="Experiência"
          title="Onde tenho criado impacto."
          description="Do desenvolvimento full-stack à automação comercial — sempre com foco em entregar valor."
        />
        <div className="mt-12 divide-y rounded-3xl border bg-card">
          {careerExperiences.map((exp, i) => (
            <AnimatedSection
              key={exp.id}
              delay={0.08 * i}
              className="grid grid-cols-1 gap-4 p-6 md:grid-cols-[180px_1fr_auto] md:items-center md:p-8"
            >
              <p className="text-sm font-medium text-primary">
                {yearRange(exp.startDate, exp.endDate)}
              </p>
              <div>
                <h3 className="font-heading text-xl tracking-wide">
                  {exp.position}
                </h3>
                <p className="text-muted-foreground">
                  {exp.company} · {exp.location}
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {exp.description[0]}
                </p>
              </div>
              <Link
                href={`/career/${exp.id}`}
                aria-label={`Detalhes — ${exp.company}`}
                className="flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <Icons.arrowUpRight className="h-4 w-4" />
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ───────────── SKILLS ───────────── */}
      <section id="competencias" className="border-y bg-muted/40 py-24">
        <div className="container">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Competências"
              title="Stack técnico."
              description="Ferramentas que uso no dia a dia para construir, integrar e automatizar."
            />
            <Link
              href="/skills"
              className={cn(buttonVariants({ variant: "outline" }), "shrink-0 rounded-full")}
            >
              Ver detalhes <Icons.arrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.slice(0, 6).map((g, i) => (
              <AnimatedSection
                key={g.title}
                delay={0.06 * i}
                className="rounded-2xl border bg-card p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  {g.title}
                </p>
                <ChipContainer textArr={g.items} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── EDUCATION ───────────── */}
      <section id="formacao" className="container py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Formação" title="Base académica." />
            <div className="mt-10 space-y-4">
              {education.map((e) => (
                <AnimatedSection
                  key={e.title}
                  className="flex gap-5 rounded-2xl border bg-card p-6"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icons.graduation className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm text-primary">{e.period}</p>
                    <h3 className="font-heading text-lg tracking-wide">
                      {e.title}
                    </h3>
                    {e.institution && (
                      <p className="text-sm text-muted-foreground">
                        {e.institution}
                      </p>
                    )}
                    {e.note && (
                      <p className="mt-2 text-xs text-muted-foreground">
                        {e.note}
                      </p>
                    )}
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Formações complementares"
              title="Sempre a aprender."
            />
            <div className="mt-10 space-y-4">
              {certifications.map((c) => (
                <AnimatedSection
                  key={c.title}
                  direction="left"
                  className="flex gap-5 rounded-2xl border bg-card p-6"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icons.award className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm text-primary">
                      {c.issuer} · {c.period}
                    </p>
                    <h3 className="font-heading text-lg tracking-wide">
                      {c.title}
                    </h3>
                    {c.description && (
                      <p className="mt-1 text-sm text-muted-foreground">
                        {c.description}
                      </p>
                    )}
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── CTA ───────────── */}
      <section className="container">
        <AnimatedSection className="relative overflow-hidden rounded-[2rem] border bg-card px-6 py-16 text-center md:px-16">
          <div className="bg-grid mask-fade pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-primary/20 blur-[100px]" />
          <div className="relative mx-auto max-w-2xl space-y-6">
            <h2 className="font-heading text-3xl leading-tight tracking-wide sm:text-5xl">
              Vamos construir algo <span className="text-gradient">juntos</span>?
            </h2>
            <p className="text-lg text-muted-foreground">
              Seja uma aplicação web, uma integração entre sistemas ou a
              automação do seu processo comercial — estou disponível para
              conversar.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-12 rounded-full px-7"
                )}
              >
                <Icons.mail className="mr-2 h-4 w-4" /> Entrar em contacto
              </Link>
              <Link
                href={siteConfig.whatsapp}
                target="_blank"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-12 rounded-full px-7"
                )}
              >
                <Icons.whatsapp className="mr-2 h-4 w-4" /> WhatsApp
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </ClientPageWrapper>
  );
}
