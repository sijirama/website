import { Link } from "react-router-dom";
import { projects, projectMarks } from "@/data/projects";
import { models } from "@/data/models";
import { homepageArticles } from "@/data/writing";

const links = [
  { label: "writing", href: "/writing" },
  { label: "portfolio", href: "https://flowcv.com/resume/qjwdae4u1j", external: true },
];
const socials = [
  { label: "github", href: "https://github.com/sijirama" },
  { label: "linkedin", href: "https://www.linkedin.com/in/oluwasijibomi-ilesanmi-8504b123a/" },
  { label: "twitter", href: "https://twitter.com/oluwasijirama" },
  { label: "letterboxd", href: "https://letterboxd.com/sijibomi/" },
  { label: "scholic", href: "https://scholic.com/u/sijibomi" },
  { label: "spotify", href: "https://open.spotify.com/user/31okn5a72nq67rs2sndgdoudfm3y" },
];
const aboutBadges = [
  "debian.gif",
  "anime.gif",
  "animegirl.gif",
  "fingers.gif",
  "firefox.gif",
  "linux.gif",
  "linuxnow.gif",
  "luffy.gif",
  "gecko.gif",
  "eyes.gif",
];
const overflowPreview = [
  ...projects.map(({ name, description }) => ({ name, description })),
  ...models.map(({ name, description }) => ({ name, description })),
  ...homepageArticles.map(({ title: name, description }) => ({ name, description })),
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-xs text-zinc-500">{children}</p>;
}

export default function Landing() {
  return <section className="font-geist w-full text-zinc-900 text-sm leading-relaxed">
    <div className="grid h-[98.9svh] w-full translate-y-[6.1svh] gap-8 md:grid-cols-2 md:gap-10">
      <div className="min-h-0 space-y-6 overflow-y-auto overscroll-contain pb-6 pr-3">
      <div className="font-times-new-roman space-y-4 text-base leading-normal text-zinc-900">
        <p>hey, you can call me siji. i build across the fullstack, but i’m happiest close to the backend: shaping the logic, infrastructure, and systems that make a product work.</p>
        <p>outside of work, i’ve been spending more time with math, ai/ml, and research-y engineering. i like reading a paper, pulling at one idea, then building a small thing to understand what’s really going on.</p>
        <p>away from the screen, i’m usually listening to music, taking a long walk, or reading or watching good works of fiction. every now and then i go raving too.</p>
      </div>
      <nav className="font-times-new-roman flex flex-wrap items-center justify-end gap-x-2 gap-y-1 text-base" aria-label="Primary navigation">
        {links.map(({ label, href, external }) => <a key={label} href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className="text-[#0645ad] underline visited:text-[#0b0080]">{label}</a>)}
        {socials.map(({ label, href }) => <a key={label} href={href} target="_blank" rel="noreferrer" className="text-[#0645ad] underline visited:text-[#0b0080]">{label}</a>)}
      </nav>
      </div>
      <div className="min-h-0 space-y-8 overflow-y-auto overscroll-contain pb-6 pr-3">
        <section aria-labelledby="projects"><ul className="space-y-4">{projects.map((project) => <li key={project.name} className="group flex items-start gap-2.5"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[9px] font-bold" style={projectMarks[project.name]}>{project.icon ? <img src={project.icon} alt="" className="h-[74%] w-[74%] rounded-md object-cover" /> : project.name.slice(0, 2).toUpperCase()}</span><span className="min-w-0 flex-1"><a href={project.href} target="_blank" rel="noreferrer" className="block text-[13px] font-medium leading-5 text-zinc-950 hover:text-orange-800">{project.name}</a><span className="block text-[11px] leading-4 text-zinc-500">{project.description}</span></span></li>)}</ul></section>
        <section className="space-y-4" aria-labelledby="models"><SectionLabel><span id="models">models</span></SectionLabel><ul className="space-y-4">{models.map((model) => <li key={model.name} className="group"><a href={model.huggingface} target="_blank" rel="noreferrer" className="block"><span className="block text-[13px] font-medium leading-5 text-zinc-950 group-hover:text-sky-700">{model.name}</span><span className="mt-1 block text-[11px] leading-4 text-zinc-500">{model.description}</span></a></li>)}</ul></section>
        <section className="space-y-4" aria-labelledby="writing"><SectionLabel><span id="writing">writing</span></SectionLabel><ul className="space-y-4">{homepageArticles.map((article) => <li key={article.slug} className="group"><Link to={`/writing/${article.slug}`} className="block"><span className="block text-[13px] font-medium leading-5 text-zinc-950 group-hover:text-pink-600">{article.title}</span><span className="mt-1 block text-[11px] leading-4 text-zinc-500">{article.description}</span></Link></li>)}</ul></section>
        <section className="space-y-4" aria-label="Temporary scroll preview">
          <SectionLabel>scroll preview</SectionLabel>
          <ul className="space-y-4">{Array.from({ length: 2 }, (_, round) => overflowPreview.map((item, index) => <li key={`${round}-${index}`}><span className="block text-[13px] font-medium leading-5 text-zinc-950">{item.name}</span><span className="mt-1 block text-[11px] leading-4 text-zinc-500">{item.description}</span></li>))}</ul>
        </section>
        <div className="flex flex-wrap gap-1" aria-label="Personal badges">
          {aboutBadges.map((badge) => <img key={badge} src={`/badges/${badge}`} alt={badge.replace(/\.(gif|png)$/, "")} width="88" height="31" loading="lazy" className="h-[31px] w-[88px] object-contain" />)}
        </div>
      </div>
    </div>
  </section>;
}
