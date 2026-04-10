import "server-only";
import fs from "node:fs";
import path from "node:path";

import type { ProjectIdea } from "./project-ideas-types";

export type { ProjectIdea } from "./project-ideas-types";

const ideasDir = path.join(process.cwd(), "project-ideas");

function titleFromMarkdown(raw: string, slug: string): string {
  const m = raw.match(/^#\s+(.+)$/m);
  if (m?.[1]) return m[1].trim();
  return slug
    .split("-")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join(" ");
}

function excerptFromContent(raw: string, max = 180): string {
  const withoutFirstHeading = raw.replace(/^#\s+.+\n+/, "");
  const text = withoutFirstHeading
    .replace(/#{1,6}\s+/gm, "")
    .replace(/\*\*|__/g, "")
    .replace(/`{1,3}[^`]*`{1,3}/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
  if (!text) return "";
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

export function getAllProjectIdeas(): ProjectIdea[] {
  if (!fs.existsSync(ideasDir)) return [];
  const files = fs
    .readdirSync(ideasDir)
    .filter((f) => f.endsWith(".md"))
    .sort();

  const ideas: ProjectIdea[] = [];

  for (const file of files) {
    const slug = file.replace(/\.md$/u, "");
    const filePath = path.join(ideasDir, file);
    const raw = fs.readFileSync(filePath, "utf8");
    const stat = fs.statSync(filePath);

    ideas.push({
      slug,
      title: titleFromMarkdown(raw, slug),
      content: raw.trimEnd(),
      excerpt: excerptFromContent(raw),
      updatedAt: stat.mtime.toISOString(),
    });
  }

  return ideas.sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
  );
}

export function getProjectIdeaBySlug(slug: string): ProjectIdea | undefined {
  const filePath = path.join(ideasDir, `${slug}.md`);
  if (!fs.existsSync(filePath)) return undefined;
  const raw = fs.readFileSync(filePath, "utf8");
  const stat = fs.statSync(filePath);
  return {
    slug,
    title: titleFromMarkdown(raw, slug),
    content: raw.trimEnd(),
    excerpt: excerptFromContent(raw),
    updatedAt: stat.mtime.toISOString(),
  };
}
