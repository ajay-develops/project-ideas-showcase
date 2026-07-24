import NextLink from "next/link";
import { Avatar, Link, Separator, Toolbar } from "@heroui/react";
import { FaGithub } from "react-icons/fa6";

import { GlobeIcon } from "@/components/link-icons";
import { ThemeToggle } from "@/components/theme-toggle-dynamic";
import { site, siteTitle } from "@/lib/site-branding";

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
            <span className="truncate text-xs text-muted">{siteTitle}</span>
          </span>
        </NextLink>
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <Separator className="hidden h-8 sm:block" orientation="vertical" />
          <nav
            aria-label="External links"
            className="flex items-center gap-2 sm:gap-3"
          >
            <Link
              aria-label="Portfolio"
              className="gap-1.5 text-sm max-sm:gap-0"
              href={site.portfolioUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Link.Icon aria-hidden className="!size-5 sm:!size-[1em]">
                <GlobeIcon />
              </Link.Icon>
              <span className="hidden sm:inline">Portfolio</span>
            </Link>
            <Link
              aria-label="Github"
              className="gap-1.5 text-sm max-sm:gap-0"
              href={site.githubUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Link.Icon aria-hidden className="!size-5 sm:!size-[1em]">
                <FaGithub className="size-full" />
              </Link.Icon>
              <span className="hidden sm:inline">Github</span>
            </Link>
          </nav>
          <ThemeToggle />
        </div>
      </Toolbar>
    </header>
  );
}
