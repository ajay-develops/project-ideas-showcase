/** Public profile snapshot — source: https://api.github.com/users/ajay-develops */
export const site = {
  authorName: "Ajay Kumar",
  githubLogin: "ajay-develops",
  tagline: "problem solver",
  location: "India",
  twitterHandle: "ajay_develops",
  avatarUrl: "https://avatars.githubusercontent.com/u/100400299?v=4",
  githubUrl: "https://github.com/ajay-develops",
  portfolioUrl: "https://ajaydevelops.in",
} as const;

export const siteTitle = "Project ideas — Ajay Kumar";

export const headerSubtitle = "Project Ideas";

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/u, "");
  }

  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) {
    return `https://${vercel.replace(/^https?:\/\//u, "").replace(/\/+$/u, "")}`;
  }

  return "http://localhost:3000";
}
