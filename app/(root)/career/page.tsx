import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import Timeline from "@/components/career/timeline";
import { Icons } from "@/components/common/icons";
import PageContainer from "@/components/common/page-container";
import { careerExperiences } from "@/config/career";
import { pagesConfig } from "@/config/pages";
import { certifications, education, languages } from "@/config/profile";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: pagesConfig.career.metadata.title,
  description: pagesConfig.career.metadata.description,
  alternates: {
    canonical: `${siteConfig.url}/career`,
  },
};

export default function CareerPage() {
  return (
    <PageContainer
      eyebrow="Carreira"
      title={pagesConfig.career.title}
      description={pagesConfig.career.description}
    >
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1.4fr_0.6fr]">
        <section>
          <h2 className="mb-8 font-heading text-3xl tracking-wide">
            Experiência profissional
          </h2>
          <Timeline experiences={careerExperiences} />
        </section>

        <aside className="space-y-10">
          <div>
            <h2 className="mb-5 flex items-center gap-2 font-heading text-xl tracking-wide">
              <Icons.graduation className="h-5 w-5 text-primary" /> Formação académica
            </h2>
            <div className="space-y-3">
              {education.map((e) => (
                <div key={e.title} className="overflow-hidden rounded-2xl border bg-card">
                  {e.image && (
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={e.image}
                        alt={`${e.title} — graduação`}
                        fill
                        sizes="(min-width: 1024px) 400px, 100vw"
                        className="object-cover object-top"
                      />
                    </div>
                  )}
                  <div className="p-5">
                  <p className="text-xs text-primary">{e.period}</p>
                  <p className="mt-1 font-medium">{e.title}</p>
                  {e.institution && (
                    <p className="text-sm text-muted-foreground">{e.institution}</p>
                  )}
                  {e.note && (
                    <p className="mt-2 text-xs text-muted-foreground">{e.note}</p>
                  )}
                  {e.link && (
                    <Link
                      href={e.link.href}
                      className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                    >
                      {e.link.label} →
                    </Link>
                  )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-5 flex items-center gap-2 font-heading text-xl tracking-wide">
              <Icons.award className="h-5 w-5 text-primary" /> Formações complementares
            </h2>
            <div className="space-y-3">
              {certifications.map((c) => (
                <div key={c.title} className="rounded-2xl border bg-card p-5">
                  <p className="text-xs text-primary">
                    {c.issuer} · {c.period}
                  </p>
                  <p className="mt-1 font-medium">{c.title}</p>
                  {c.description && (
                    <p className="mt-1 text-sm text-muted-foreground">{c.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-5 flex items-center gap-2 font-heading text-xl tracking-wide">
              <Icons.languages className="h-5 w-5 text-primary" /> Idiomas
            </h2>
            <div className="space-y-3">
              {languages.map((l) => (
                <div
                  key={l.name}
                  className="flex items-center justify-between gap-4 rounded-2xl border bg-card p-5"
                >
                  <p className="font-medium">{l.name}</p>
                  <p className="text-right text-sm text-muted-foreground">{l.level}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </PageContainer>
  );
}
