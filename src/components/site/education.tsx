import { BookOpen, GraduationCap, MapPin } from "lucide-react";
import { education } from "@/data/portfolio";

export function Education() {
  return (
    <section id="education" className="scroll-mt-24 border-t border-line bg-elev">
      <div className="section-shell">
        <p className="eyebrow">05 / Education</p>
        <h2 className="section-title">Strong foundations.<br /><span className="text-gold">Continuous learning.</span></h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
          <article className="glass-card relative overflow-hidden p-7 sm:p-9">
            <div aria-hidden className="absolute -top-10 -right-8 size-48 rounded-full bg-gold/5 blur-3xl" />
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-xl border border-gold/25 bg-gold/10 text-gold"><GraduationCap className="size-6" /></span>
              <span className="text-xs font-bold tracking-widest text-gold uppercase">Undergraduate degree</span>
            </div>
            <h3 className="mt-6 font-display text-2xl font-semibold leading-snug sm:text-3xl">{education.degree}</h3>
            <p className="mt-3 text-lg font-medium text-fg">{education.institution}</p>
            <p className="mt-3 inline-flex items-center gap-2 text-sm text-muted"><MapPin className="size-4" /> {education.location}</p>
            <p className="mt-1 text-sm text-muted">{education.period}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-line pt-6">
              <span className="font-display text-4xl font-bold text-gold">{education.cgpa}</span>
              <span className="text-sm text-muted">Current CGPA</span>
            </div>
          </article>
          <article className="glass-card p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <BookOpen className="size-5 text-gold" />
              <h3 className="font-display text-lg font-semibold">Academic foundations</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">Areas reflected in my coursework and technical projects.</p>
            <ul className="mt-6 grid gap-3">
              {education.highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-fg">
                  <span aria-hidden className="size-1.5 rounded-full bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
