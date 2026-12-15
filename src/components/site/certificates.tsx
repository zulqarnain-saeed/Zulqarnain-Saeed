import { useState } from "react";
import { ArrowUpRight, Award, ChevronDown } from "lucide-react";
import { certificates } from "@/data/portfolio";

export function Certificates() {
  const [expanded, setExpanded] = useState(false);
  const featured = certificates.filter((item) => item.featured);
  const shown = expanded ? certificates : featured;
  const additional = certificates.length - featured.length;

  return (
    <section id="certificates" className="scroll-mt-24 border-y border-line bg-elev">
      <div className="section-shell">
        <p className="eyebrow">07 / Certifications</p>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 className="section-title">Certifications{" "}<br /><span className="text-gold">and coursework</span></h2>
            <p className="section-intro">Linux, networking, programming and security.{" "}<a className="text-gold underline underline-offset-4" href="https://www.credly.com/users/zulqarnain--saeed" target="_blank" rel="noopener noreferrer">View my Cisco badge on Credly</a></p>
          </div>
          <span className="rounded-full border border-line bg-bg px-4 py-2 text-sm text-muted">{certificates.length} listed credentials</span>
        </div>
        <div id="all-certificates" className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((item) => {
            const externalCredential = item.href.startsWith("https://www.coursera.org/verify/") || item.href.startsWith("https://www.netacad.com/");
            return (
              <article key={item.id} className="certificate-card flex flex-col rounded-card border border-line bg-bg p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="grid size-10 place-items-center rounded-xl border border-gold/20 bg-gold/10 text-gold">
                    <Award className="size-5" />
                  </span>
                  <span className="rounded-full border border-line px-3 py-1 text-[11px] text-muted">{item.when}</span>
                </div>
                <p className="mt-5 text-[11px] font-bold tracking-[.12em] text-gold uppercase">{item.track}</p>
                <h3 className="mt-2 flex-1 font-display text-[19px] font-semibold leading-snug">{item.title}</h3>
                <p className="mt-3 text-sm text-muted">{item.issuer}</p>
                <a href={item.href} target="_blank" rel="noopener noreferrer"
                  aria-label={(externalCredential ? "Open credential for " : "View LinkedIn record for ") + item.title}
                  className="mt-6 inline-flex min-h-11 items-center justify-between gap-2 border-t border-line pt-4 text-sm font-bold text-gold hover:underline">
                  {externalCredential ? "View credential" : "View LinkedIn record"} <ArrowUpRight className="size-4" />
                </a>
              </article>
            );
          })}
        </div>
        <div className="mt-8 flex flex-col items-center gap-3">
          <button type="button" aria-expanded={expanded} aria-controls="all-certificates" className="outline-btn"
            onClick={() => setExpanded((previous) => !previous)}>
            {expanded ? "Show featured certificates" : "View all " + certificates.length + " certificates"}
            <ChevronDown className={"size-4 transition-transform " + (expanded ? "rotate-180" : "")} />
          </button>
          <span className="text-center text-xs text-dim">
            {additional} additional entries from existing portfolio records. Credential links open in a new tab.
          </span>
        </div>
      </div>
    </section>
  );
}
