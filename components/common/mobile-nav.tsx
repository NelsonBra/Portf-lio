import Link from "next/link";
import * as React from "react";

import { Icons } from "@/components/common/icons";
import { siteConfig } from "@/config/site";
import { useLockBody } from "@/hooks/use-lock-body";

interface MobileNavProps {
  items: { title: string; href: string; disabled?: boolean }[];
  children?: React.ReactNode;
}

export function MobileNav({ items, children }: MobileNavProps) {
  useLockBody();

  return (
    <div className="fixed inset-0 top-16 z-50 h-[calc(100vh-4rem)] overflow-auto bg-background/95 p-6 backdrop-blur animate-in fade-in slide-in-from-top-4 md:hidden">
      <nav className="grid gap-1">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.disabled ? "#" : item.href}
            className="flex items-center justify-between border-b py-4 font-heading text-2xl tracking-wide"
          >
            {item.title}
            <Icons.arrowUpRight className="h-5 w-5 text-primary" />
          </Link>
        ))}
      </nav>
      <Link
        href={siteConfig.resumePath}
        target="_blank"
        className="mt-8 flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground"
      >
        <Icons.download className="mr-2 h-4 w-4" /> Descarregar currículo
      </Link>
      {children}
    </div>
  );
}
