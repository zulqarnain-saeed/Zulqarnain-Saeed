import { ArrowUpRight } from "lucide-react";
import { focus } from "@/data/portfolio";

export function Focus() {
  return (
    <section id="work" className="scroll-mt-24 border-y border-line bg-elev">
      <div className="section-shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">02 / Areas of focus</p>
            <h2 className="section-title">Where curiosity<br /><span className="text-lime">meets implementation.</span></h2>
            <p className="section-intro">The foundations I'm working on today, and the directions I'm interested in next.</p>
          </div>
          <a href="#projects" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-lime hover:underline">See project examples <ArrowUpRight className="size-4" /></a>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {focus.map((item) => (
            <article key={item.num} className="glass-card group flex flex-col p-6 transition-all hover:border-lime/50">
              <span className="font-display text-sm font-bold tracking-widest text-lime">{item.num}</span>
              <h3 className="mt-6 font-display text-[1.35rem] font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-[1.8] text-muted">{item.body}</p>
              <ul className="mt-7 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-line px-2.5 py-1.5 text-[11px] font-medium text-muted">{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
