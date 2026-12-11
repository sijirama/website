import React from "react";
import { ArrowLeft, Check, Share2 } from "lucide-react";
import { Link } from "react-router-dom";
import Markdown from "markdown-to-jsx";
import { caveat, dmSans, manrope } from "@/lib/fonts";
import { PreBlock } from "@/lib/syntaxhighlight";
import type { ArticlePost } from "@/lib/articles";

export default function ArticlePostContent({ post }: { post: ArticlePost }) {
  const [copied, setCopied] = React.useState(false);
  const handwritten = post.style === "handwritten";
  const tags = Array.isArray(post.tags) ? post.tags : [];

  async function share() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  React.useEffect(() => {
    document.title = `${post.title} · siji`;
    if (post.ogImage) {
      let image = document.querySelector('meta[property="og:image"]');
      if (!image) {
        image = document.createElement("meta");
        image.setAttribute("property", "og:image");
        document.head.appendChild(image);
      }
      image.setAttribute("content", post.ogImage);
    }
  }, [post]);

  return <div className={`${dmSans.className} min-h-svh bg-zinc-50 p-4 md:p-6`}><article className="mx-auto max-w-3xl">
    <div className="mb-8 flex items-center justify-between"><Link to="/writing" className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-pink-500"><ArrowLeft className="size-4" /> writing</Link><button onClick={share} className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-pink-500">{copied ? <Check className="size-4 text-green-500" /> : <Share2 className="size-4" />}{copied ? "copied" : "share"}</button></div>
    <header className="mb-8 space-y-3"><h1 className={`${handwritten ? caveat.className : manrope.className} ${handwritten ? "text-4xl md:text-5xl" : "text-2xl md:text-3xl font-bold tracking-tight"} leading-snug text-zinc-900`}>{post.title}</h1>{post.description && <p className="text-sm leading-relaxed text-zinc-500">{post.description}</p>}<div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">{post.publishedAt && <span>{post.publishedAt}</span>}{tags.map((tag) => <span key={tag}>#{tag}</span>)}</div></header>
    <div className={`${handwritten ? caveat.className : dmSans.className} prose prose-zinc max-w-none ${handwritten ? "prose-lg prose-p:text-[22px] prose-p:leading-snug" : "prose-base prose-p:text-[15px] prose-p:leading-relaxed"} prose-headings:text-zinc-900 prose-p:text-zinc-700 prose-a:text-pink-500 prose-a:no-underline hover:prose-a:underline prose-strong:font-normal prose-code:text-pink-600 prose-li:text-zinc-700`}><Markdown options={{ overrides: { pre: PreBlock } }}>{post.content}</Markdown></div>
  </article></div>;
}
