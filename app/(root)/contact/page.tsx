import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Icons } from "@/components/common/icons";
import PageContainer from "@/components/common/page-container";
import { ContactForm } from "@/components/forms/contact-form";
import { pagesConfig } from "@/config/pages";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: pagesConfig.contact.metadata.title,
  description: pagesConfig.contact.metadata.description,
};

const channels = [
  {
    icon: Icons.mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: Icons.whatsapp,
    label: "WhatsApp / Telefone",
    value: siteConfig.phone,
    href: siteConfig.whatsapp,
  },
  {
    icon: Icons.linkedin,
    label: "LinkedIn",
    value: "nelson-bravo",
    href: siteConfig.links.linkedin,
  },
  {
    icon: Icons.gitHub,
    label: "GitHub",
    value: "@NelsonBra",
    href: siteConfig.links.github,
  },
];

export default function ContactPage() {
  return (
    <PageContainer
      eyebrow="Vamos conversar"
      title={pagesConfig.contact.title}
      description={pagesConfig.contact.description}
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-4">
          <div className="flex items-center gap-4 rounded-2xl border bg-card p-5">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border bg-muted">
              <Image
                src="/nelson-perfil-claro.jpg"
                alt={siteConfig.fullName}
                fill
                sizes="128px"
                className="object-cover object-top"
                style={{ transform: "scale(1.7)", transformOrigin: "50% 8%" }}
              />
            </div>
            <div className="min-w-0">
              <p className="font-heading text-lg tracking-wide">{siteConfig.fullName}</p>
              <p className="text-sm text-muted-foreground">
                Fala diretamente comigo pelo canal que preferires.
              </p>
            </div>
          </div>
          {channels.map((c) => (
            <Link
              key={c.label}
              href={c.href}
              target="_blank"
              className="card-hover group flex items-center gap-4 rounded-2xl border bg-card p-5"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <c.icon className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {c.label}
                </p>
                <p className="truncate font-medium">{c.value}</p>
              </div>
              <Icons.arrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
            </Link>
          ))}
          <div className="flex items-center gap-4 rounded-2xl border bg-card p-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Icons.mapPin className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Localização
              </p>
              <p className="font-medium">{siteConfig.location}</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border bg-card p-6 md:p-10">
          <h2 className="font-heading text-2xl tracking-wide">Envie uma mensagem</h2>
          <p className="mb-8 mt-2 text-sm text-muted-foreground">
            Respondo normalmente em menos de 24 horas.
          </p>
          <ContactForm />
        </div>
      </div>
    </PageContainer>
  );
}
