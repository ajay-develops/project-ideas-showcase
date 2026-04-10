import type { ProjectIdea } from "./project-ideas-types";
import Fuse from "fuse.js";

export type HomeListMode = "latest" | "search";

export function filterIdeasForHome(
  ideas: ProjectIdea[],
  query: string,
  latestCount = 6,
): { mode: HomeListMode; items: ProjectIdea[] } {
  const q = query.trim().toLowerCase();
  if (!q) {
    return { mode: "latest", items: ideas.slice(0, latestCount) };
  }

  const normalize = (value: string) => value.trim().toLowerCase();

  // 1) Name-focused fuzzy pass (title + slug) gets top priority.
  const nameFuse = new Fuse(ideas, {
    threshold: 0.4,
    includeScore: true,
    ignoreLocation: true,
    keys: [
      { name: "title", weight: 0.75 },
      { name: "slug", weight: 0.25 },
    ],
  });

  // 2) Content fuzzy pass is secondary for matches not already included.
  const contentFuse = new Fuse(ideas, {
    threshold: 0.35,
    includeScore: true,
    ignoreLocation: true,
    keys: [{ name: "content", weight: 1 }],
  });
  const contentResults = contentFuse.search(q);
  const contentMap = new Map(contentResults.map((result) => [result.item.slug, result]));

  const nameResults = nameFuse.search(q);
  const nameMap = new Map(nameResults.map((result) => [result.item.slug, result]));

  const items = [...ideas]
    .map((idea) => {
      const nameResult = nameMap.get(idea.slug);
      const containsName =
        normalize(idea.title).includes(q) || normalize(idea.slug).includes(q);
      const containsBody = normalize(idea.content).includes(q);

      if (nameResult || containsName) {
        return {
          idea,
          tier: 0,
          score: nameResult?.score ?? 0,
        };
      }

      const contentResult = contentMap.get(idea.slug);
      if (contentResult || containsBody) {
        return {
          idea,
          tier: 1,
          score: contentResult?.score ?? 0.6,
        };
      }

      return null;
    })
    .filter((value): value is { idea: ProjectIdea; tier: number; score: number } => Boolean(value))
    .sort((a, b) => {
      if (a.tier !== b.tier) return a.tier - b.tier;
      if (a.score !== b.score) return a.score - b.score;
      return new Date(b.idea.updatedAt).getTime() - new Date(a.idea.updatedAt).getTime();
    })
    .map((entry) => entry.idea);

  return { mode: "search", items };
}
