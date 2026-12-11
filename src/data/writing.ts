export type Article = {
  slug: string;
  title: string;
  url: string;
  tags: string[];
  homepage: boolean;
  publishedAt: string | null;
  description: string;
  ogImage?: string;
};

export const articles: Article[] = [
  {
    slug: "attention-residual-connections",
    title: "Attention Residual Connections",
    url: "https://github.com/sijirama/cerebrum/blob/master/Public/Research/Attention%20Residual%20Connections.md",
    tags: ["research", "ml", "transformers"],
    homepage: true,
    publishedAt: "2026-03-19",
    description: "attention over depth, replacing fixed residual weights.",
  },
  {
    slug: "bayestheoremmaxxing",
    title: "bayestheoremmaxxing",
    url: "https://github.com/sijirama/cerebrum/blob/master/Public/Writing/bayestheoremmaxxing.md",
    tags: ["writing", "personal"],
    homepage: true,
    publishedAt: null,
    description: "a personal case for learning to love correction.",
  },
  {
    slug: "dorian-gray",
    title: "Dorian Gray",
    url: "https://github.com/sijirama/cerebrum/blob/master/Public/Writing/the%20picture%20dorian%20gray.md",
    tags: ["writing", "books", "personal"],
    homepage: true,
    publishedAt: null,
    description: "notes on hedonism and The Picture of Dorian Gray.",
  },
];

export const homepageArticles = articles.filter((article) => article.homepage).slice(0, 4);
