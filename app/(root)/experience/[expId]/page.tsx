import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

import { ClientPageWrapper } from "@/components/common/client-page-wrapper";
import { Icons } from "@/components/common/icons";
import { buttonVariants } from "@/components/ui/button";
import ChipContainer from "@/components/ui/chip-container";
import { Experiences } from "@/config/experience";
import { cn } from "@/lib/utils";

interface ExperiencePageProps {
  params: {
    expId: string;
  };
}

export function generateStaticParams() {
  return Experiences.map((exp) => ({ expId: exp.id }));
}

export function generateMetadata({ params }: ExperiencePageProps): Metadata {
  const exp = Experiences.find((val) => val.id === params.expId);
  return {
    title: exp?.companyName ?? "Projeto",
    description: exp?.shortDescription,
  };
}

export default function Experience({ params }: ExperiencePageProps) {
  const exp = Experiences.find((val) => val.id === params.expId);
  if (!exp) {
    redirect("/experience");
  }

  const facts = [
    { label: "Tipo", value: exp.type === "Professional" ? "Profissional" : exp.type === "Academic" ? "Académico" : "Pessoal" },
    { label: "Papel", value: exp.role ?? "Desenvolvimento full-stack" },
    { label: "Período", value: `${exp.startDate.getFullYear()} — ${exp.endDate === "Present" ? "Atual" : exp.endDate.getFullYear()}` },
  ];

  return (
    <ClientPageWrapper>
      <article>
        {/* Header */}
        <header className="relative overflow-hidden border-b">
          <div className="bg-grid mask-fade pointer-events-none absolute inset-0" />
          <div className="container relative py-12 md:py-16">
            <Link
              href="/experience"
              className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
            >
              <Icons.chevronLeft className="mr-1 h-4 w-4" /> Todos os projetos
            </Link>
            <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl space-y-4">
                {exp.tagline && (
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
                    {exp.tagline}
                  </p>
                )}
                <h1 className="font-heading text-4xl tracking-wide md:text-6xl">
                  {exp.companyName}
                </h1>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  {exp.shortDescription}
                </p>
              </div>
              <div className="flex gap-3">
                {exp.websiteLink && (
                  <Link
                    href={exp.websiteLink}
                    target="_blank"
                    className={cn(buttonVariants(), "rounded-full px-6")}
                  >
                    Visitar site <Icons.arrowUpRight className="ml-2 h-4 w-4" />
                  </Link>
                )}
                {exp.githubLink && (
                  <Link
                    href={exp.githubLink}
                    target="_blank"
                    className={cn(buttonVariants({ variant: "outline" }), "rounded-full px-6")}
                  >
                    <Icons.gitHub className="mr-2 h-4 w-4" /> Código
                  </Link>
                )}
              </div>
            </div>
          </div>
        </header>

        <div className="container py-12 md:py-16">
          {/* Cover */}
          <div className="overflow-hidden rounded-3xl border bg-card p-3 shadow-2xl shadow-primary/5">
            <div className={cn("relative aspect-[3/2] overflow-hidden rounded-2xl", exp.coverBg ?? "bg-white")}>
              <Image
                src={exp.coverImg}
                alt={exp.companyName}
                fill
                priority
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="object-contain"
              />
            </div>
          </div>

          {/* Facts */}
          <dl className="mt-10 grid gap-4 sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f.label} className="rounded-2xl border bg-card p-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  {f.label}
                </dt>
                <dd className="mt-2 font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>

          {exp.metrics && (
            <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
              {exp.metrics.map((m) => (
                <div key={m.label} className="rounded-2xl border bg-card p-5">
                  <p className="font-heading text-3xl text-primary">{m.value}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{m.label}</p>
                </div>
              ))}
            </div>
          )}

          {/* Overview */}
          <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_0.7fr]">
            <section className="space-y-5">
              <h2 className="font-heading text-3xl tracking-wide">Visão geral</h2>
              {exp.descriptionDetails.paragraphs.map((p, i) => (
                <p key={i} className="leading-relaxed text-muted-foreground">
                  {p}
                </p>
              ))}
            </section>
            <aside className="space-y-8">
              <div>
                <h2 className="font-heading text-xl tracking-wide">Tecnologias</h2>
                <ChipContainer textArr={exp.techStack} />
              </div>
              <div>
                <h2 className="font-heading text-xl tracking-wide">Destaques</h2>
                <ul className="mt-4 space-y-3">
                  {exp.descriptionDetails.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-sm text-muted-foreground">
                      <Icons.check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          {/* Gallery */}
          <section className="mt-20 space-y-16">
            <h2 className="font-heading text-3xl tracking-wide">Galeria</h2>
            {exp.pagesInfoArr.map((page, i) => (
              <div key={page.title} className="space-y-6">
                <div className="flex items-baseline gap-4">
                  <span className="font-heading text-sm text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-heading text-2xl tracking-wide">{page.title}</h3>
                    {page.description && (
                      <p className="mt-1 max-w-2xl text-muted-foreground">
                        {page.description}
                      </p>
                    )}
                  </div>
                </div>
                <div
                  className={cn(
                    "grid gap-6",
                    page.layout === "phone"
                      ? "sm:grid-cols-2 lg:grid-cols-3"
                      : page.imgArr.length > 1 && "md:grid-cols-2"
                  )}
                >
                  {page.imgArr.map((img) => (
                    <a
                      key={img}
                      href={img}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Abrir imagem em tamanho real"
                      className={cn(
                        "block overflow-hidden rounded-3xl border bg-card p-3 transition-colors hover:border-primary/60",
                        page.layout === "phone" && "mx-auto w-full max-w-xs"
                      )}
                    >
                      <Image
                        src={img}
                        alt={page.title}
                        width={1200}
                        height={800}
                        sizes={
                          page.layout === "phone"
                            ? "320px"
                            : page.imgArr.length > 1
                              ? "(min-width: 768px) 600px, 100vw"
                              : "(min-width: 1024px) 1200px, 100vw"
                        }
                        className="h-auto w-full rounded-2xl bg-muted"
                      />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </section>

          <div className="mt-20 flex justify-center">
            <Link
              href="/experience"
              className={cn(buttonVariants({ variant: "outline" }), "rounded-full px-6")}
            >
              <Icons.chevronLeft className="mr-2 h-4 w-4" /> Todos os projetos
            </Link>
          </div>
        </div>
      </article>
    </ClientPageWrapper>
  );
}
