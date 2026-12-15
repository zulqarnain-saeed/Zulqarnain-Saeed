import { Award, BriefcaseBusiness, ArrowUpRight } from "lucide-react";
import { achievements, experience } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-line">
      <div className="section-shell">
        <p className="eyebrow">06 / Experience and achievements</p>
        <h2 className="section-title">Campus outreach{" "}<br /><span className="text-gold">and customer support</span></h2>
        <p className="section-intro">Work and outreach have shaped how I communicate, solve problems and collaborate alongside my technical studies.</p>
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.25fr_.75fr]">
          <ol className="relative space-y-5 border-l border-line pl-6 sm:pl-9">
            {experience.map((job) => (
              <li key={job.org} className="relative glass-card p-6 sm:p-7">
                <span aria-hidden className="absolute top-8 -left-[30px] grid size-2.5 place-items-center rounded-full bg-gold ring-4 ring-bg sm:-left-[42px]" />
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-bold sm:text-xl">{job.role}</p>
                    <p className="mt-1 text-sm font-semibold text-gold">{job.org}</p>
                  </div>
                  <span className="rounded-full border border-line px-3 py-1 text-xs text-muted">{job.when}</span>
                </div>
                <p className="mt-3 flex items-center gap-2 text-xs text-dim"><BriefcaseBusiness className="size-3.5" /> {job.place}</p>
                <ul className="mt-5 space-y-3">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full bg-gold" />{point}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <aside id="achievements" className="glass-card h-fit scroll-mt-24 p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-gold/10 text-gold"><Award className="size-5" /></span>
              <div>
                <p className="text-[11px] font-bold tracking-widest text-gold uppercase">Recognition</p>
                <h3 className="font-display text-xl font-semibold">Achievements</h3>
              </div>
            </div>
            <div className="mt-7 space-y-5">
              {achievements.map((item) => (
                <div key={item.title} className="border-b border-line pb-5 last:border-0 last:pb-0">
                  <p className="font-display text-[17px] font-semibold">{item.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
                </div>
              ))}
            </div>
            <a href="#certificates" className="mt-7 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-gold hover:underline">
              See my certifications <ArrowUpRight className="size-4" />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
