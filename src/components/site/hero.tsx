import { ArrowDownRight, ArrowUpRight, Github, Linkedin, MapPin, Sparkles } from "lucide-react";
import { profile } from "@/data/portfolio";

export function Hero() {
  return (
    <section id="top" className="hero-sky">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-20 pb-22 sm:px-7 lg:min-h-[730px] lg:grid-cols-[1.17fr_0.83fr] lg:gap-18 lg:pt-20 lg:pb-24">
        <div className="fade-enter">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-lime/25 bg-lime/8 px-4 py-2 text-[11px] font-bold tracking-[0.11em] text-lime uppercase sm:text-xs">
            <span className="size-2 rounded-full bg-lime shadow-[0_0_13px_#82ecd7]" />
            {profile.availability}
          </div>

          <p className="mt-9 flex items-center gap-2 text-sm font-medium tracking-wide text-muted">
            <Sparkles className="size-4 text-lime" /> Hello, I'm
          </p>
          <h1 className="mt-3 font-display text-[clamp(3.2rem,7.2vw,6rem)] leading-[1.03] font-bold tracking-[-0.055em]">
            Zulqarnain
            <span className="block bg-gradient-to-r from-lime via-[#a5cff5] to-[#a99cff] bg-clip-text text-transparent">Saeed.</span>
          </h1>
          <p className="mt-6 font-display text-lg font-medium text-fg sm:text-[1.35rem]">
            C++ developer. Aspiring software engineer.
          </p>
          <p className="mt-4 max-w-xl text-[15px] leading-[1.85] text-muted sm:text-base">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="primary-btn">
              Explore my work <ArrowUpRight className="size-4" />
            </a>
            <a href={profile.resume} className="outline-btn">
              View résumé <ArrowDownRight className="size-4" />
            </a>
            <a href="#contact" className="outline-btn">Get in touch</a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-line/70 pt-5">
            <span className="mr-2 text-[11px] font-bold tracking-[0.16em] text-dim uppercase">Find me on</span>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold text-fg transition-colors hover:border-lime hover:text-lime">
              <Github className="size-4" /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold text-fg transition-colors hover:border-lime hover:text-lime">
              <Linkedin className="size-4" /> LinkedIn
            </a>
            <span className="inline-flex items-center gap-1.5 text-xs text-dim"><MapPin className="size-3.5" /> Lahore, Pakistan</span>
          </div>
        </div>

        <div className="fade-enter relative mx-auto w-full max-w-[410px] lg:ml-auto" style={{ animationDelay: ".14s" }}>
          <div aria-hidden className="absolute -inset-6 -z-10 rounded-full bg-lime/10 blur-3xl" />
          <div className="portrait-frame rounded-[2rem] p-2.5">
            <img src={profile.portrait} alt="Portrait of Zulqarnain Saeed" width="800" height="800" fetchPriority="high"
              className="aspect-[4/4.35] w-full rounded-[1.45rem] object-cover object-center" />
          </div>
          <div className="absolute -bottom-6 -left-5 rounded-2xl border border-line bg-elev/95 px-5 py-3.5 shadow-xl backdrop-blur sm:-left-9">
            <p className="text-[10px] font-bold tracking-[.17em] text-dim uppercase">Education</p>
            <p className="mt-1 font-display text-base font-bold">BS Computer Science</p>
            <p className="mt-0.5 text-xs text-muted">University of Central Punjab</p>
          </div>
          <div className="absolute -top-4 -right-2 rounded-2xl border border-lime/40 bg-elev/95 px-4 py-3 shadow-xl backdrop-blur sm:-right-6">
            <p className="text-[10px] font-bold tracking-[.13em] text-dim uppercase">Current CGPA</p>
            <p className="mt-1 font-display text-xl font-bold text-lime">3.53 <span className="text-sm font-normal text-muted">/ 4.00</span></p>
          </div>
        </div>
      </div>
      <div className="aurora-line" />
    </section>
  );
}
