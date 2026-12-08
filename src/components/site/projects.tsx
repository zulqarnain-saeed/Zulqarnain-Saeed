import { useEffect, useMemo, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, ChevronDown, Github, X } from "lucide-react";
import { filters, projects, type Project, type SkillKey } from "@/data/portfolio";
import { ProjectVisual } from "@/components/site/project-art";
import { cn } from "@/lib/cn";

const featured = projects.filter((project) => project.featured);
const additional = projects.filter((project) => !project.featured);

function ProjectCard({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  return (
    <article className="project-card glass-card flex h-full flex-col overflow-hidden">
      <button type="button" onClick={() => onOpen(project)}
        aria-label={"View details for " + project.title} className="group block aspect-video w-full overflow-hidden bg-bg text-left">
        <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.035]">
          <ProjectVisual project={project} />
        </div>
      </button>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] font-bold tracking-[.12em] text-gold uppercase">{project.eyebrow}</p>
        <h3 className="mt-2 font-display text-[1.35rem] leading-snug font-semibold">{project.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-[1.75] text-muted">{project.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.stack.slice(0, 4).map((tag) => (
            <li key={tag} className="rounded-lg border border-line bg-bg px-2.5 py-1 text-[11px] text-muted">{tag}</li>
          ))}
        </ul>
        <div className="mt-5 flex items-center justify-between gap-2 border-t border-line pt-4">
          <button type="button" onClick={() => onOpen(project)}
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-fg hover:text-gold">
            Case details <ArrowUpRight className="size-3.5" />
          </button>
          <div className="flex items-center gap-2">
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer"
                aria-label={"Open live demo of " + project.title}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3.5 text-[13px] font-semibold text-gold hover:bg-gold/20">
                Live <ArrowUpRight className="size-3.5" />
              </a>
            )}
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              aria-label={"View " + project.title + " source on GitHub"}
              className="grid size-11 place-items-center rounded-full border border-line text-fg hover:border-gold hover:text-gold">
              <Github className="size-[18px]" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [expanded, setExpanded] = useState(false);
  const [filter, setFilter] = useState<"all" | SkillKey>("all");
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    if (window.location.hash === "#explore") setExpanded(true);
  }, []);

  const visible = useMemo(
    () => additional.filter((project) => filter === "all" || project.skills.includes(filter)),
    [filter],
  );

  function toggleMore() {
    if (expanded) {
      setExpanded(false);
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      setExpanded(true);
      requestAnimationFrame(() => {
        document.getElementById("explore")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  return (
    <section id="projects" className="scroll-mt-24 border-t border-line bg-elev">
      <div className="section-shell">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow">04 / Selected projects</p>
            <h2 className="section-title">Ideas brought to life.<br /><span className="text-gold">Code you can explore.</span></h2>
            <p className="section-intro">Academic C++ systems, web interfaces and browser tools. Each project links to its source; live previews are provided where available.</p>
          </div>
          <a href="https://github.com/zulqarnain-saeed?tab=repositories" target="_blank" rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 font-semibold text-gold hover:underline">
            Browse GitHub <ArrowUpRight className="size-4" />
          </a>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={setSelected} />
          ))}
        </div>
        <div className="mt-9 flex flex-col items-center gap-3">
          <button type="button" id="explore-toggle" onClick={toggleMore}
            aria-expanded={expanded} aria-controls="explore" className="outline-btn">
            {expanded ? "Show featured projects only" : "Explore " + additional.length + " more projects"}
            <ChevronDown className={cn("size-4 transition-transform", expanded && "rotate-180")} />
          </button>
          <p className="text-center text-xs text-dim">All {projects.length} public repositories are included in this portfolio.</p>
        </div>
        <div id="explore" className="scroll-mt-24" hidden={!expanded}>
          {expanded && (
            <div className="pt-9">
              <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-xl font-semibold">More work and experiments</h3>
                <div role="group" aria-label="Filter additional projects" className="flex flex-wrap gap-2">
                  {filters.map((item) => (
                    <button type="button" key={item.id} aria-pressed={filter === item.id}
                      onClick={() => setFilter(item.id)}
                      className={cn("min-h-11 rounded-full border px-4 py-2 text-xs font-semibold transition-colors",
                        filter === item.id ? "border-gold bg-gold text-ink" : "border-line bg-bg text-muted hover:border-gold hover:text-fg")}>
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {visible.map((project) => (
                  <ProjectCard key={project.id} project={project} onOpen={setSelected} />
                ))}
              </div>
              {visible.length === 0 && <p className="mt-6 text-sm text-muted">No additional projects match this filter. Choose All projects.</p>}
            </div>
          )}
        </div>
      </div>

      <Dialog.Root open={Boolean(selected)} onOpenChange={(next) => { if (!next) setSelected(null); }}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[#050505]/90 backdrop-blur-md" />
          <Dialog.Content className="fixed top-1/2 left-1/2 z-50 max-h-[92vh] w-[min(760px,calc(100%-1.5rem))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border border-line bg-surface p-5 shadow-2xl outline-none sm:p-7">
            {selected && (
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow">{selected.eyebrow}</p>
                    <Dialog.Title className="mt-2 font-display text-2xl font-bold sm:text-3xl">{selected.title}</Dialog.Title>
                    <p className="mt-2 text-xs text-dim">{selected.year}</p>
                  </div>
                  <Dialog.Close aria-label="Close project details"
                    className="grid size-11 shrink-0 place-items-center rounded-full border border-line hover:border-gold">
                    <X className="size-4" />
                  </Dialog.Close>
                </div>
                <div className="mt-6 aspect-video overflow-hidden rounded-2xl border border-line bg-bg">
                  <ProjectVisual project={selected} />
                </div>
                <Dialog.Description className="mt-6 text-sm leading-[1.85] text-muted">{selected.detail}</Dialog.Description>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {selected.stack.map((tag) => (
                    <li key={tag} className="rounded-full border border-line bg-bg px-3 py-1.5 text-xs text-muted">{tag}</li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href={selected.github} target="_blank" rel="noopener noreferrer" className="primary-btn">
                    <Github className="size-4" /> View source
                  </a>
                  {selected.live && (
                    <a href={selected.live} target="_blank" rel="noopener noreferrer" className="outline-btn">
                      Live preview <ArrowUpRight className="size-4" />
                    </a>
                  )}
                </div>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
