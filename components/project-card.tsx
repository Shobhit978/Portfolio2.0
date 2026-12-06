import Image from "next/image";
import { Globe, Github } from "lucide-react";
import { DATA } from "@/data/resume";

type Project = (typeof DATA.projects)[number];
const Badge = ({ children }: { children: React.ReactNode }) => <span className="rounded-md border bg-muted px-2 py-0.5 text-[11px] font-medium">{children}</span>;
const btn = "inline-flex items-center gap-1 rounded-md bg-foreground px-2 py-1 text-xs text-background";

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-lg">
      <div className="relative aspect-video overflow-hidden border-b">
        <Image src={p.image} alt={`${p.title} preview`} fill sizes="(min-width:640px) 380px, 100vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-semibold leading-snug">{p.title}</h3>
        {p.period && <time className="text-xs text-muted-foreground">{p.period}</time>}
        <p className="text-sm text-muted-foreground">{p.description}</p>
        <p className="text-sm"><b>Problem: </b><span className="text-muted-foreground">{p.problem}</span></p>
        <p className="text-sm"><b>Impact: </b><span className="text-muted-foreground">{p.impact}</span></p>
        <div className="mt-auto flex flex-wrap gap-1 pt-2">{p.tech.map((t) => <Badge key={t}>{t}</Badge>)}</div>
        {(p.live || p.source) && (
          <div className="flex gap-1.5 pt-1">
            {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className={btn}><Globe className="size-3" />Website</a>}
            {p.source && <a href={p.source} target="_blank" rel="noopener noreferrer" className={btn}><Github className="size-3" />Source</a>}
          </div>
        )}
      </div>
    </article>
  );
}
