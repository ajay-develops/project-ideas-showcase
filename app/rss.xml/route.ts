import { getAllProjectIdeas } from "@/lib/project-ideas";
import { getSiteUrl, siteTitle } from "@/lib/site-branding";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function GET() {
  const base = getSiteUrl();
  const ideas = getAllProjectIdeas();

  const items = ideas
    .map((idea) => {
      const url = `${base}/ideas/${idea.slug}`;
      return [
        "<item>",
        `<title>${escapeXml(idea.title)}</title>`,
        `<link>${escapeXml(url)}</link>`,
        `<guid>${escapeXml(url)}</guid>`,
        `<description>${escapeXml(idea.excerpt)}</description>`,
        `<pubDate>${new Date(idea.updatedAt).toUTCString()}</pubDate>`,
        "</item>",
      ].join("");
    })
    .join("");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(siteTitle)}</title>
    <link>${escapeXml(base)}</link>
    <description>${escapeXml("Latest project ideas in markdown format.")}</description>
    <language>en</language>
    ${items}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
