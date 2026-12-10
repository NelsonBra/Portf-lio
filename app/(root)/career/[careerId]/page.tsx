import { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { ClientPageWrapper } from "@/components/common/client-page-wrapper";
import { Icons } from "@/components/common/icons";
import { buttonVariants } from "@/components/ui/button";
import ChipContainer from "@/components/ui/chip-container";
import { careerExperiences } from "@/config/career";
import { cn } from "@/lib/utils";

interface CareerDetailPageProps {
  params: {
    careerId: string;
  };
}

export function generateStaticParams() {
  return careerExperiences.map((c) => ({ careerId: c.id }));
}

export function generateMetadata({ params }: CareerDetailPageProps): Metadata {
  const career = careerExperiences.find((c) => c.id === params.careerId);
  return {
    title: career ? `${career.position} · ${career.company}` : "Percurso",
  };
}

export default function CareerDetailPage({ params }: CareerDetailPageProps) {
  const career = careerExperiences.find((c) => c.id === params.careerId);

  if (!career) {
    redirect("/career");
  }

  const period = `${career.startDate.getFullYear()} – ${
    career.endDate === "Present" ? "Atual" : career.endDate.getFullYear()
  }`;

  return (
    <ClientPageWrapper>
      <article className="container max-w-3xl py-12 md:py-16">
        <Link
          href="/career"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
        >
          <Icons.chevronLeft className="mr-1 h-4 w-4" /> Percurso
        </Link>

        <div className="mt-8 rounded-3xl border bg-card p-6 md:p-10">
          <span className="inline-flex items-center rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            {period}
          </span>
          <div className="mt-6 flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 font-heading text-xl text-primary">
              {career.company.charAt(0)}
            </span>
            <div>
              <h1 className="font-heading text-2xl tracking-wide md:text-4xl">
                {career.position}
              </h1>
              <p className="text-muted-foreground">
                {career.company} · {career.location}
              </p>
            </div>
          </div>

          <h2 className="mt-10 font-heading text-xl tracking-wide">Responsabilidades</h2>
          <ul className="mt-4 space-y-3">
            {career.description.map((d) => (
              <li key={d} className="flex gap-3 leading-relaxed text-muted-foreground">
                <Icons.check className="mt-1 h-4 w-4 shrink-0 text-primary" />
                {d}
              </li>
            ))}
          </ul>

          <h2 className="mt-10 font-heading text-xl tracking-wide">Tecnologias</h2>
          <ChipContainer textArr={career.skills} />
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/career"
            className={cn(buttonVariants({ variant: "outline" }), "rounded-full px-6")}
          >
            <Icons.chevronLeft className="mr-2 h-4 w-4" /> Todo o percurso
          </Link>
        </div>
      </article>
    </ClientPageWrapper>
  );
}
