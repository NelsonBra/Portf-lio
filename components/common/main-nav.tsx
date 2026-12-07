"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { Icons } from "@/components/common/icons";
import { MobileNav } from "@/components/common/mobile-nav";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface MainNavProps {
  items?: { title: string; href: string; disabled?: boolean }[];
  /** Actions rendered on the right side of the header */
  children?: React.ReactNode;
}

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/40 bg-primary/10 font-heading text-sm tracking-wider text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        NB
      </span>
      <span className="whitespace-nowrap font-heading text-lg tracking-wide">
        {siteConfig.authorName}
      </span>
    </Link>
  );
}

export function MainNav({ items, children }: MainNavProps) {
  const [showMobileMenu, setShowMobileMenu] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    setShowMobileMenu(false);
  }, [pathname]);

  return (
    <div className="flex w-full items-center justify-between">
      <div className="flex items-center gap-6 lg:gap-10">
        <Logo />
        {items?.length ? (
          <nav className="hidden items-center gap-1 md:flex">
            {items.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.disabled ? "#" : item.href}
                  className={cn(
                    "whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors lg:px-4",
                    active
                      ? "bg-accent text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.title}
                </Link>
              );
            })}
          </nav>
        ) : null}
      </div>
      <div className="flex items-center gap-2">
        {children}
        <button
          className="flex h-9 w-9 items-center justify-center rounded-full border md:hidden"
          onClick={() => setShowMobileMenu(!showMobileMenu)}
          aria-label={showMobileMenu ? "Fechar menu" : "Abrir menu"}
        >
          {showMobileMenu ? (
            <Icons.close className="h-4 w-4" />
          ) : (
            <Icons.menu className="h-4 w-4" />
          )}
        </button>
      </div>
      {showMobileMenu && items && <MobileNav items={items} />}
    </div>
  );
}
