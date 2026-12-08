import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "@/data/portfolio";
import { cn } from "@/lib/cn";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Focus" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#experience", label: "Experience" },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive("#" + visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.45] },
    );
    links.forEach((link) => {
      const node = document.getElementById(link.href.slice(1));
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    if (open) window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-bg/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-3 px-5 sm:px-7">
        <a href="#top" onClick={() => setOpen(false)} aria-label="Zulqarnain Saeed, back to top" className="group flex items-center gap-2 font-display text-lg font-bold tracking-tight">
          <span className="grid size-10 place-items-center rounded-xl border border-gold/30 bg-gold/10 text-sm text-gold">ZS</span>
          <span className="hidden sm:inline">Zulqarnain<span className="text-gold">.</span></span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} aria-current={active === link.href ? "location" : undefined}
              className={cn("rounded-full px-2.5 py-2 text-[13px] font-medium text-muted transition-colors hover:bg-surface hover:text-fg",
                active === link.href && "bg-surface text-gold")}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={profile.resume} className="hidden min-h-10 items-center gap-1.5 rounded-full border border-line px-4 text-sm font-semibold text-fg hover:border-gold hover:text-gold sm:inline-flex">
            View CV <ArrowUpRight className="size-3.5" />
          </a>
          <a href="#contact" onClick={() => setOpen(false)} className="primary-btn !min-h-10 !px-4">Let's connect</a>
          <button type="button" id="menu-toggle" className="inline-flex size-11 items-center justify-center rounded-full border border-line text-fg lg:hidden"
            aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((value) => !value)}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-navigation" className="absolute inset-x-0 top-full z-40 h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-bg lg:hidden">
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-6xl flex-col px-5 py-5 sm:px-7">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}
                className="border-b border-line py-3.5 font-display text-lg font-semibold hover:text-gold">
                {link.label}
              </a>
            ))}
            <a href={profile.resume} onClick={() => setOpen(false)} className="py-4 text-sm font-semibold text-gold">View printable CV</a>
          </nav>
        </div>
      )}
    </header>
  );
}
