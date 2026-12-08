import { ArrowUpRight, Code2, Cpu, Database, Wrench } from "lucide-react";
import { skillGroups, stackBars } from "@/data/portfolio";

const icons = [Code2, Cpu, Database, Wrench];
const max = Math.max(...stackBars.map((item) => item.value));

export function Skills() {
  return (
    <section id="skills" className="section-shell scroll-mt-24">
      <p className="eyebrow">03 / Technical toolkit</p>
      <h2 className="section-title">Tools, languages and<br /><span className="text-lime">core CS foundations.</span></h2>
      <p className="section-intro">Skills learned through coursework, personal practice and projects. I distinguish my current foundations from fields I'm still exploring.</p>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {skillGroups.map((group, index) => {
          const Icon = icons[index] || Code2;
          return (
            <article key={group.title} className="glass-card p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-lime/10 text-lime"><Icon className="size-5" /></span>
                <h3 className="font-display text-lg font-semibold">{group.title}</h3>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {group.items.map((skill) => (
                  <li key={skill} className="rounded-lg border border-line bg-bg px-3 py-2 text-[13px] font-medium text-muted">{skill}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <div className="mt-5 grid gap-5 rounded-card border border-line bg-elev p-6 sm:p-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <div>
          <p className="text-xs font-bold tracking-widest text-lime uppercase">Public work at a glance</p>
          <h3 className="mt-3 font-display text-xl font-semibold">Project coverage, not a skill score.</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">A simple breakdown of the 15 repositories linked from this portfolio.</p>
          <a href="#projects" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-lime hover:underline">Explore repositories <ArrowUpRight className="size-4" /></a>
        </div>
        <ul className="space-y-5">
          {stackBars.map((item) => (
            <li key={item.label}>
              <div className="mb-2 flex flex-wrap justify-between gap-2 text-sm">
                <span className="font-semibold text-fg">{item.label}</span>
                <span className="text-muted">{item.note}</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-bg">
                <div className="h-full rounded-full bg-gradient-to-r from-lime to-[#a6b6ff]" style={{ width: String((item.value / max) * 100) + "%" }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
