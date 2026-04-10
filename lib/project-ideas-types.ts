export type ProjectIdea = {
  slug: string;
  title: string;
  /** Full markdown source (rendered on the idea page; used for search). */
  content: string;
  excerpt: string;
  updatedAt: string;
};
