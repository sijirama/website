import { BookOpen, BriefcaseBusiness, Github, Twitter } from "lucide-react";
import { Link } from "react-router-dom";
import { manrope } from "@/lib/fonts";
import { projects, projectMarks } from "@/data/projects";
import { models } from "@/data/models";
import { homepageArticles } from "@/data/writing";

const links = [
  { label: "writing", href: "/writing", icon: BookOpen },
  { label: "portfolio", href: "https://flowcv.com/resume/qjwdae4u1j", icon: BriefcaseBusiness, external: true },
];
const socials = [
  { label: "github", href: "https://github.com/sijirama", icon: Github },
  { label: "twitter", href: "https://twitter.com/oluwasijirama", icon: Twitter },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-xs text-zinc-500">{children}</p>;
}

export default function Landing() {
  return <section className={`w-full text-zinc-900 ${manrope.className} text-sm leading-relaxed`}>
    <div className="grid w-full gap-12 md:grid-cols-2 md:gap-16">
      <div className="space-y-6 self-start">
      <nav className="flex w-full items-center justify-end gap-1" aria-label="Primary navigation">{links.map(({ label, href, icon: Icon, external }) => <a key={label} href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className="group inline-flex shrink-0 items-center gap-1 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-[11px] text-zinc-600 hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950"><Icon className="size-3 shrink-0 text-zinc-400" aria-hidden="true" />{label}</a>)}{socials.map(({ label, href, icon: Icon }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="group inline-flex size-7 shrink-0 items-center justify-center rounded-md border border-zinc-200 bg-zinc-50 text-zinc-500 hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950"><Icon className="size-3 text-zinc-400" aria-hidden="true" /></a>)}</nav>
      <div className="space-y-3 text-[15px] leading-[1.55] text-zinc-700">
        <p>hey, you can call me siji. i work across the fullstack, but i prefer backend work: business logic, infrastructure, and the systems underneath the product.</p>
        <p>lately, most of my spare time has been going into math, ai/ml, and research-y engineering: reading papers, building small systems, and trying to move closer to that kind of work.</p>
      </div>
      </div>
      <div className="space-y-8">
        <section className="space-y-4" aria-labelledby="projects"><SectionLabel><span id="projects">work</span> <span className="ml-1 text-zinc-300">/</span> <span className="ml-1">{String(projects.length).padStart(2, "0")}</span></SectionLabel><ul className="space-y-4">{projects.map((project) => <li key={project.name} className="group flex items-start gap-2.5"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[9px] font-bold" style={projectMarks[project.name]}>{project.icon ? <img src={project.icon} alt="" className="h-[74%] w-[74%] rounded-md object-cover" /> : project.name.slice(0, 2).toUpperCase()}</span><span className="min-w-0 flex-1"><a href={project.href} target="_blank" rel="noreferrer" className="block text-[13px] font-medium leading-5 text-zinc-950 hover:text-orange-800">{project.name}</a><span className="block text-[11px] leading-4 text-zinc-400">{project.description}</span></span></li>)}</ul></section>
        <section className="space-y-4" aria-labelledby="models"><SectionLabel><span id="models">models</span> <span className="ml-1 text-zinc-300">/</span> <span className="ml-1">{String(models.length).padStart(2, "0")}</span></SectionLabel><ul className="space-y-4">{models.map((model) => <li key={model.name} className="group"><a href={model.huggingface} target="_blank" rel="noreferrer" className="block"><span className="block text-[13px] font-medium leading-5 text-zinc-950 group-hover:text-sky-700">{model.name}</span><span className="mt-1 block text-[11px] leading-4 text-zinc-400">{model.description}</span></a></li>)}</ul></section>
        <section className="space-y-4" aria-labelledby="writing"><SectionLabel><span id="writing">writing</span> <span className="ml-1 text-zinc-300">/</span> <span className="ml-1">{String(homepageArticles.length).padStart(2, "0")}</span></SectionLabel><ul className="space-y-4">{homepageArticles.map((article) => <li key={article.slug} className="group"><Link to={`/writing/${article.slug}`} className="block"><span className="block text-[13px] font-medium leading-5 text-zinc-950 group-hover:text-pink-600">{article.title}</span><span className="mt-1 block text-[11px] leading-4 text-zinc-400">{article.description}</span></Link></li>)}</ul></section>
      </div>
    </div>
  </section>;
}
