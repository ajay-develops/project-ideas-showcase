import NextLink from "next/link";
import { Surface } from "@heroui/react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-6 px-4 py-24 text-center">
      <Surface className="w-full rounded-3xl p-8" variant="secondary">
        <h1 className="text-xl font-semibold text-foreground">This idea does not exist</h1>
        <p className="mt-2 text-sm text-muted">
          The Markdown file may have been renamed or removed from{" "}
          <code className="rounded-md bg-surface-tertiary px-1.5 py-0.5 text-xs">
            project-ideas/
          </code>
          .
        </p>
        <NextLink
          className="mt-6 inline-flex h-10 items-center justify-center rounded-full bg-accent px-5 text-sm font-semibold text-accent-foreground outline-none transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          href="/"
        >
          Back home
        </NextLink>
      </Surface>
    </div>
  );
}
