import Link from "next/link";
import * as React from "react";

import { routesConfig } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { SocialLinks } from "@/config/socials";
import { cn } from "@/lib/utils";

export function SiteFooter({ className }: React.HTMLAttributes<HTMLElement>) {
  return (
    <footer className={cn("mt-24 border-t", className)}>
      <div className="container grid grid-cols-1 gap-10 py-12 md:grid-cols-3">
        <div className="space-y-3">
          <p className="font-heading text-xl tracking-wide">
            {siteConfig.authorName}
          </p>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            {siteConfig.role}
          </p>
          <p className="text-sm text-muted-foreground">{siteConfig.location}</p>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Navegação
          </p>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            <li>
              <Link href="/" className="hover:text-primary">
                Início
              </Link>
            </li>
            {routesConfig.mainNav.map((item: any) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-primary">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Contacto
          </p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="block text-sm hover:text-primary"
          >
            {siteConfig.email}
          </a>
          <a href={siteConfig.phoneHref} className="block text-sm hover:text-primary">
            {siteConfig.phone}
          </a>
          <div className="flex gap-2 pt-2">
            {SocialLinks.map((item) => (
              <Link
                key={item.name}
                href={item.link}
                target="_blank"
                aria-label={item.name}
                className="flex h-10 w-10 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <item.icon className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t">
        <div className="container flex flex-col items-center justify-between gap-2 py-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.fullName}. Todos os direitos
            reservados.
          </p>
          <p>Feito com Next.js & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
