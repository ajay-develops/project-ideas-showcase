import type { ReactNode } from "react";
import NextLink from "next/link";
import { Avatar, Link, Separator, Toolbar } from "@heroui/react";
import { FaGithub } from "react-icons/fa6";

import { GlobeIcon } from "@/components/link-icons";
import { ThemeToggle } from "@/components/theme-toggle-dynamic";
import { headerSubtitle, site } from "@/lib/site-branding";

type HeaderNavLinkProps = {
  href: string;
  label: string;
  icon: ReactNode;
};

function HeaderNavLink({ href, label, icon }: HeaderNavLinkProps) {
  return (
    <Link
      className="flex flex-col items-center gap-0.5 text-[10px] leading-tight no-underline sm:text-xs"
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      <Link.Icon aria-hidden className="!size-4 sm:!size-[1.125em]">
        {icon}
      </Link.Icon>
      <span>{label}</span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="border-b border-divider bg-background/80 backdrop-blur-md">
      <Toolbar className="mx-auto flex h-16 w-full max-w-3xl items-center gap-2 px-4 sm:gap-3 sm:px-6">
        <NextLink className="flex min-w-0 items-center gap-3 sm:flex-1" href="/">
          <Avatar className="size-10 shrink-0">
            <Avatar.Image alt="" src={site.avatarUrl} />
            <Avatar.Fallback>{site.authorName.slice(0, 1)}</Avatar.Fallback>
          </Avatar>
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-semibold text-foreground">
              {site.authorName}
            </span>
            <span className="truncate text-xs text-muted">{headerSubtitle}</span>
          </span>
        </NextLink>
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <Separator className="hidden h-8 sm:block" orientation="vertical" />
          <nav
            aria-label="External links"
            className="flex items-center gap-2 sm:gap-4"
          >
            <HeaderNavLink
              href={site.portfolioUrl}
              icon={<GlobeIcon />}
              label="Portfolio"
            />
            <HeaderNavLink
              href={site.githubUrl}
              icon={<FaGithub className="size-full" />}
              label="Github"
            />
          </nav>
          <ThemeToggle />
        </div>
      </Toolbar>
    </header>
  );
}
