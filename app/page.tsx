import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import ProjectCard from "@/components/project-card";
import { DATA } from "@/data/resume";

const D = 0.04;
const Pill = ({ children }: { children: React.ReactNode }) => <span className="inline-block rounded-lg bg-foreground px-3 py-1 text-sm text-background">{children}</span>;
const Logo = ({ t }: { t: string }) => <div aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-full border bg-muted text-xs font-semibold">{t}</div>;

export default function Page() {
  return (
    <div className="flex flex-col gap-14">
      <section id="home" className="flex items-center justify-between gap-6">
        <div className="flex-1">
          <BlurFade delay={D}><h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Hi, I&apos;m Shobhit <span className="wave">👋</span></h1></BlurFade>
          <BlurFade delay={D * 2}><p className="mt-2 text-sm text-muted-foreground sm:text-base">{DATA.description}</p></BlurFade>
          <BlurFade delay={D * 3}><p className="mt-3 text-sm text-muted-foreground">{DATA.summary}</p></BlurFade>
        </div>
        <BlurFade delay={D}>
          <Image src={DATA.avatar} alt="Shobhit Singh" width={112} height={112} priority className="size-24 rounded-full border object-cover object-[50%_35%] sm:size-28" />
        </BlurFade>
      </section>

      <section id="about"><BlurFade delay={D}><h2 className="text-xl font-bold">About</h2></BlurFade>
        <BlurFade delay={D * 2}><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{DATA.about}</p></BlurFade></section>

      <section id="education" className="flex flex-col gap-4"><BlurFade delay={D}><h2 className="text-xl font-bold">Education</h2></BlurFade>
        {DATA.education.map((e, i) => (
          <BlurFade key={i} delay={D * (2 + i)}>
            <div className="flex items-center gap-4">
              <Logo t={e.logo} />
              <div className="flex-1 text-sm"><h3 className="font-semibold">{e.school}</h3><p className="text-muted-foreground">{e.degree}</p><p className="text-xs text-muted-foreground">{e.detail}</p></div>
              <span className="text-right text-xs text-muted-foreground">{e.period}</span>
            </div>
          </BlurFade>
        ))}</section>

      {DATA.work.length > 0 && (
        <section id="work" className="flex flex-col gap-4"><h2 className="text-xl font-bold">Work Experience</h2>
          {DATA.work.map((w) => (
            <details key={w.company} className="rounded-lg border p-3"><summary className="flex cursor-pointer items-center gap-3"><Logo t={w.logo} /><span className="flex-1 text-sm font-semibold">{w.company}<span className="block font-normal text-muted-foreground">{w.title}</span></span><span className="text-xs text-muted-foreground">{w.period}</span></summary><p className="mt-2 text-sm text-muted-foreground">{w.description}</p></details>
          ))}</section>
      )}

      <section id="skills" className="flex flex-col gap-4"><BlurFade delay={D}><h2 className="text-xl font-bold">Skills</h2></BlurFade>
        {DATA.skills.map((s, i) => (
          <BlurFade key={s.category} delay={D * (2 + i)}>
            <h3 className="mb-2 text-sm font-semibold">{s.category}</h3>
            <ul className="flex flex-wrap gap-1.5">{s.items.map((k) => <li key={k} className="rounded-md border bg-muted px-2.5 py-1 text-xs font-medium transition-transform duration-200 hover:-translate-y-0.5 hover:bg-foreground hover:text-background">{k}</li>)}</ul>
          </BlurFade>
        ))}</section>

      <section id="projects" className="flex flex-col gap-6">
        <BlurFade delay={D}><div className="flex flex-col items-center gap-2 text-center">
          <Pill>My Projects</Pill>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Check out my latest work</h2>
          <p className="max-w-xl text-sm text-muted-foreground">I enjoy turning ideas into practical applications. Here are some of the projects I have built to solve real-world problems.</p>
        </div></BlurFade>
        <div className="grid gap-4 sm:grid-cols-2">
          {DATA.projects.map((p, i) => (
            <BlurFade key={p.title} delay={D * (2 + i)} className={p.featured ? "sm:col-span-2" : ""}><ProjectCard p={p} /></BlurFade>
          ))}
        </div>
      </section>

      <section id="beyond" className="flex flex-col gap-6">
        <BlurFade><div className="flex flex-col items-center gap-2 text-center"><Pill>Beyond Coding</Pill><h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">I like challenging myself</h2></div></BlurFade>
        <ol className="relative ml-5 border-l">
          {DATA.achievements.map((a, i) => (
            <li key={a.title} className="relative mb-6 ml-6"><BlurFade delay={D * i}>
              <span aria-hidden className="absolute -left-[41px] flex size-8 items-center justify-center rounded-full border bg-background text-base">{a.logo}</span>
              <h3 className="text-sm font-semibold">{a.title}</h3>
              {a.date && <time className="text-xs text-muted-foreground">{a.date}</time>}
              <p className="text-sm text-muted-foreground">{a.description}</p>
            </BlurFade></li>
          ))}
        </ol>
      </section>

      <section id="contact"><BlurFade><div className="flex flex-col items-center gap-3 text-center">
        <Pill>Contact</Pill>
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Get in Touch</h2>
        <p className="max-w-xl text-sm text-muted-foreground">I&apos;m always open to discussing new projects, internship opportunities, collaborations and technology. Feel free to reach out!</p>
        <p className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm underline underline-offset-4">
          <a href={`mailto:${DATA.contact.email}`}>Email</a>
          <a href={DATA.contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={DATA.contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={DATA.resume} target="_blank" rel="noopener noreferrer">Resume</a>
        </p>
      </div></BlurFade></section>
    </div>
  );
}
