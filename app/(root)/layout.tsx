import Link from "next/link";

import { Icons } from "@/components/common/icons";
import { MainNav } from "@/components/common/main-nav";
import { ModeToggle } from "@/components/common/mode-toggle";
import { SiteFooter } from "@/components/common/site-footer";
import { buttonVariants } from "@/components/ui/button";
import { routesConfig } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface MarketingLayoutProps {
  children: React.ReactNode;
}

export default function MarketingLayout({ children }: MarketingLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="glass sticky top-0 z-50 border-b border-border/60">
        <div className="container flex h-16 items-center">
          <MainNav items={routesConfig.mainNav}>
            <ModeToggle />
            <Link
              href={siteConfig.resumePath}
              target="_blank"
              className={cn(
                buttonVariants({ size: "sm" }),
                "hidden rounded-full px-4 sm:inline-flex"
              )}
            >
              <Icons.download className="mr-2 h-4 w-4" /> Currículo
            </Link>
          </MainNav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
