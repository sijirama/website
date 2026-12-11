import type { Article } from "@/data/writing";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";
const CACHE_TTL_MS = 5 * 60_000;
const cache = new Map<string, { expiresAt: number; value: Promise<string | null> }>();

export type ArticlePost = Article & { title: string; content: string; style?: string; status?: string };

function parseFrontmatter(raw: string): { data: Record<string, unknown>; content: string } {
  if (!raw.startsWith("---")) return { data: {}, content: raw };
  const end = raw.indexOf("\n---", 3);
  if (end === -1) return { data: {}, content: raw };
  const data: Record<string, unknown> = {};
  for (const line of raw.slice(4, end).trim().split("\n")) {
    const separator = line.indexOf(":");
    if (separator === -1) continue;
    const key = line.slice(0, separator).trim();
    const value = line.slice(separator + 1).trim();
    if (!key || !value) continue;
    data[key] = value.startsWith("[") && value.endsWith("]")
      ? value.slice(1, -1).split(",").map((item) => item.trim().replace(/^['"]|['"]$/g, "")).filter(Boolean)
      : value.replace(/^['"]|['"]$/g, "");
  }
  return { data, content: raw.slice(end + 4).trim() };
}

export async function getArticle(article: Article): Promise<ArticlePost | null> {
  const cached = cache.get(article.url);
  if (cached && cached.expiresAt > Date.now()) return cached.value.then((content) => content ? buildArticle(article, content) : null);
  const value = fetch(`${API_URL}/api/articles/content?url=${encodeURIComponent(article.url)}`)
    .then(async (response) => response.ok ? (await response.json()).content as string : null)
    .catch(() => null);
  cache.set(article.url, { value, expiresAt: Date.now() + CACHE_TTL_MS });
  return value.then((content) => content ? buildArticle(article, content) : null);
}

function buildArticle(article: Article, raw: string): ArticlePost {
  const parsed = parseFrontmatter(raw);
  const firstH1 = parsed.content.match(/^#\s+(.+)$/m);
  const content = firstH1 ? parsed.content.replace(/^#\s+.+$/m, "").trim() : parsed.content;
  return { ...article, ...parsed.data, title: String(parsed.data.title || firstH1?.[1] || article.slug), content } as ArticlePost;
}
