import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import ArticlePostContent from "@/components/ArticlePostContent";
import { articles } from "@/data/writing";
import { getArticle, type ArticlePost } from "@/lib/articles";

export default function WritingArticlePage() {
  const { slug } = useParams();
  const article = articles.find((item) => item.slug === slug);
  const [post, setPost] = useState<ArticlePost | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  useEffect(() => {
    if (!article) return;
    let active = true;
    const timeout = window.setTimeout(() => {
      if (active) setTimedOut(true);
    }, 12_000);
    getArticle(article).then((result) => {
      if (active) setPost(result);
    });
    return () => {
      active = false;
      window.clearTimeout(timeout);
    };
  }, [article]);
  if (!article) return <Navigate to="/writing" replace />;
  if (!post && timedOut) return <main className="grid min-h-svh place-items-center bg-white px-6 text-center">
    <div className="space-y-4">
      <p className="text-sm text-zinc-600">this article is taking a while to load.</p>
      <div className="flex items-center justify-center gap-4 text-xs">
        <button onClick={() => window.location.reload()} className="text-zinc-900 underline underline-offset-4">try again</button>
        <Link to="/" className="text-zinc-500 underline underline-offset-4">back home</Link>
      </div>
    </div>
  </main>;
  if (!post) return <main className="grid min-h-svh place-items-center bg-white px-6">
    <div className="flex flex-col items-center gap-4" role="status" aria-live="polite">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-zinc-200 border-t-zinc-700" />
      <span className="text-xs tracking-wide text-zinc-500">fetching from the notebook</span>
    </div>
  </main>;
  return <ArticlePostContent post={post} />;
}
