import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-7 lg:grid-cols-[1.7fr_.8fr_.8fr]">
        <div>
          <a href="#top" className="inline-flex items-center gap-2 font-display text-xl font-bold">
            <span className="grid size-10 place-items-center rounded-xl border border-gold/30 bg-gold/10 text-sm text-gold">ZS</span>
            Zulqarnain Saeed<span className="text-gold">.</span>
          </a>
          <p className="mt-4 max-w-sm text-sm leading-[1.8] text-muted">
            Computer Science undergraduate at UCP. Building thoughtful C++ applications, exploring systems and creating web experiences.
          </p>
          <p className="mt-4 text-xs text-dim">Lahore, Pakistan · Open to software engineering internships.</p>
        </div>
        <nav aria-label="Footer navigation">
          <h2 className="text-xs font-bold tracking-[.18em] text-dim uppercase">Explore</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li><a href="#about" className="hover:text-gold">About</a></li>
            <li><a href="#skills" className="hover:text-gold">Skills</a></li>
            <li><a href="#projects" className="hover:text-gold">Projects</a></li>
            <li><a href="#education" className="hover:text-gold">Education</a></li>
            <li><a href="#experience" className="hover:text-gold">Experience</a></li>
            <li><a href="#certificates" className="hover:text-gold">Certifications</a></li>
          </ul>
        </nav>
        <div>
          <h2 className="text-xs font-bold tracking-[.18em] text-dim uppercase">Get in touch</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li><a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-gold"><Github className="size-4" /> GitHub</a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-gold"><Linkedin className="size-4" /> LinkedIn</a></li>
            <li><a href={"mailto:" + profile.email} className="inline-flex items-center gap-2 break-all text-gold hover:underline"><Mail className="size-4 shrink-0" /> {profile.email}</a></li>
            <li><a href={profile.resume} className="hover:text-gold">View printable CV</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-3 border-t border-line px-5 py-6 text-xs text-dim sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <p>© {new Date().getFullYear()} Zulqarnain Saeed · Built with React, TypeScript & Vite.</p>
        <a href="#top" className="inline-flex min-h-11 items-center gap-2 font-semibold text-muted hover:text-gold">Back to top <ArrowUp className="size-3.5" /></a>
      </div>
    </footer>
  );
}
