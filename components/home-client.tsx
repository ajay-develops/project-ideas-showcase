"use client";

import NextLink from "next/link";
import { useMemo, useState } from "react";
import { Card, Label, SearchField, Separator, Surface } from "@heroui/react";

import { filterIdeasForHome } from "@/lib/filter-ideas";

import type { ProjectIdea } from "@/lib/project-ideas-types";

import { site } from "@/lib/site-branding";

type HomeClientProps = {
  ideas: ProjectIdea[];
};

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("en", {
      dateStyle: "medium",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function HomeClient({ ideas }: HomeClientProps) {
  const [query, setQuery] = useState("");

  const { mode, items } = useMemo(
    () => filterIdeasForHome(ideas, query, 6),
    [ideas, query],
  );

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-10 sm:px-6">
      <section className="flex flex-col gap-2">
        <p className="text-sm font-medium uppercase tracking-wide text-muted">
          Hey friends
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Ideas I might build next
        </h1>
        <p className="text-base text-muted">
          Curated by {site.authorName} — {site.tagline}. Based in{" "}
          {site.location}.
          {/* Add your own Markdown files under{" "}
          <code className="rounded-md bg-surface-secondary px-1.5 py-0.5 text-sm">
            project-ideas/
          </code>{" "}
          to grow this list. */}
        </p>
      </section>

      <Surface
        className="flex flex-col gap-4 rounded-3xl p-6"
        variant="secondary"
      >
        <SearchField name="idea-search" onChange={setQuery} value={query}>
          <Label className="sr-only">Search project ideas</Label>
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input
              autoComplete="off"
              className="min-w-0 flex-1"
              placeholder="Search by title or content…"
            />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>
        <p className="text-sm text-muted">
          {mode === "latest"
            ? "Showing the newest ideas. Start typing to search everything."
            : items.length === 0
              ? "No matches — try another word."
              : `Matches prioritize titles, then body text (${items.length} found).`}
        </p>
      </Surface>

      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold text-foreground">
            {mode === "latest" ? "Latest ideas" : "Results"}
          </h2>
          <Separator className="flex-1" />
        </div>

        <ul className="grid list-none gap-4 p-0 sm:grid-cols-1">
          {items.map((idea) => (
            <li key={idea.slug}>
              <Card
                className="group h-full transition-[transform,box-shadow] hover:bg-surface-tertiary"
                variant="default"
              >
                <NextLink
                  className="block rounded-3xl p-0 outline-none"
                  href={`/ideas/${idea.slug}`}
                >
                  <Card.Header>
                    <Card.Title className="group-hover:text-accent">
                      {idea.title}
                    </Card.Title>
                    <Card.Description>{idea.excerpt}</Card.Description>
                  </Card.Header>
                </NextLink>
                <Card.Footer className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
                  <span>Updated {formatDate(idea.updatedAt)}</span>
                  <NextLink
                    className="font-medium text-accent underline-offset-4 outline-none hover:underline focus-visible:underline"
                    href={`/ideas/${idea.slug}`}
                  >
                    Open idea →
                  </NextLink>
                </Card.Footer>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
