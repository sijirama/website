import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { articles } from "@/data/writing";
import { dmSans, manrope } from "@/lib/fonts";

export default function WritingPage() {
  return <main className={`${dmSans.className} min-h-svh bg-white px-4 py-8 md:px-8`}><div className="mx-auto w-full max-w-2xl"><header className="mb-10 flex items-start justify-between gap-4"><div><h1 className={`${manrope.className} text-3xl font-bold tracking-tight text-zinc-900`}>writing</h1><p className="mt-2 text-sm text-zinc-500">notes, research and things i’m still thinking about.</p></div><Link to="/" className="mt-1 text-xs text-zinc-400 hover:text-pink-600">← home</Link></header><div className="flex flex-col divide-y divide-zinc-100">{articles.map((article) => <Link key={article.slug} to={`/writing/${article.slug}`} className="group flex items-start justify-between gap-6 py-5 first:pt-0"><span><span className="block font-medium text-zinc-900 group-hover:text-pink-600">{article.title}</span><span className="mt-1 block max-w-xl text-sm text-zinc-500">{article.description}</span><span className="mt-2 flex gap-2 text-xs text-zinc-400">{article.publishedAt && <span>{article.publishedAt}</span>}{article.tags.map((tag) => <span key={tag}>#{tag}</span>)}</span></span><ArrowUpRight className="mt-1 size-4 shrink-0 text-zinc-300 group-hover:text-pink-500" /></Link>)}</div></div></main>;
}
