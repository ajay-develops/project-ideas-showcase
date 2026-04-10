import NextLink from "next/link";
import { Avatar, Link, Separator, Toolbar } from "@heroui/react";

import { site, siteTitle } from "@/lib/site-branding";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="border-b border-divider bg-background/80 backdrop-blur-md">
      <Toolbar className="mx-auto flex h-16 max-w-3xl items-center gap-3 px-4 sm:px-6">
        <NextLink className="flex min-w-0 flex-1 items-center gap-3" href="/">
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
        <Separator className="hidden h-8 sm:block" orientation="vertical" />
        <div className="flex shrink-0 flex-wrap items-center justify-end gap-2 sm:gap-3">
          <ThemeToggle />
          <Link
            className="hidden text-sm sm:inline-flex"
            href={site.githubUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            Profile
            <Link.Icon aria-hidden />
          </Link>
          <Link
            className="text-sm"
            href={site.githubUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            @{site.githubLogin}
            <Link.Icon aria-hidden />
          </Link>
        </div>
      </Toolbar>
    </header>
  );
}
