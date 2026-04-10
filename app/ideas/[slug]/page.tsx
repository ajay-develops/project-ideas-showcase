import type { Metadata } from "next";
import NextLink from "next/link";
import { notFound } from "next/navigation";
import { Separator, Surface } from "@heroui/react";

import { MarkdownContent } from "@/components/markdown-content";
import { getAllProjectIdeas, getProjectIdeaBySlug } from "@/lib/project-ideas";
import { siteTitle } from "@/lib/site-branding";

export function generateStaticParams() {
  return getAllProjectIdeas().map((i) => ({ slug: i.slug }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const idea = getProjectIdeaBySlug(slug);
  if (!idea) {
    return { title: "Not found" };
  }
  return {
    title: idea.title,
    description: idea.excerpt,
    openGraph: {
      title: idea.title,
      description: idea.excerpt,
    },
  };
}

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("en", {
      dateStyle: "long",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default async function IdeaPage({ params }: PageProps) {
  const { slug } = await params;
  const idea = getProjectIdeaBySlug(slug);
  if (!idea) {
    notFound();
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb">
        <NextLink
          className="text-sm text-muted underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:underline"
          href="/"
        >
          ← All ideas
        </NextLink>
      </nav>

      <header className="flex flex-col gap-2">
        <p className="text-xs font-medium uppercase tracking-wide text-muted">{siteTitle}</p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {idea.title}
        </h1>
        <p className="text-sm text-muted">Last updated {formatDate(idea.updatedAt)}</p>
      </header>

      <Separator />

      <Surface className="rounded-3xl p-6 sm:p-8" variant="secondary">
        <MarkdownContent markdown={idea.content} />
      </Surface>
    </div>
  );
}
