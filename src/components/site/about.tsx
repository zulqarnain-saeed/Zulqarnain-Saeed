import { ArrowUpRight, BookOpen, Code2, Compass } from "lucide-react";
import { profile } from "@/data/portfolio";

const principles = [
  { title: "Learn by building", text: "I turn coursework into interactive applications and develop my understanding through implementation.", icon: Code2 },
  { title: "Understand the fundamentals", text: "Algorithms, software design, debugging and system behavior matter more to me than buzzwords.", icon: BookOpen },
  { title: "Keep improving", text: "I want to grow into a software engineer who writes maintainable, secure and useful systems.", icon: Compass },
];

export function About() {
  return (
    <section id="about" className="section-shell scroll-mt-24">
      <div className="grid items-start gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="eyebrow">01 / About</p>
          <h2 className="section-title">Curious by nature.<br /><span className="text-gold">Practical by choice.</span></h2>
          <p className="section-intro">
            I enjoy the process of taking a concept from a diagram or idea to software that people can actually interact with.
          </p>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-gold hover:underline">
            Explore my GitHub <ArrowUpRight className="size-4" />
          </a>
        </div>
        <div>
          <p className="text-[15px] leading-[1.9] text-muted">
            I'm a <strong className="font-semibold text-fg">Computer Science undergraduate at UCP in Lahore</strong>,
            building a foundation in C++ development, object-oriented programming, data structures and algorithms.
            My academic work includes an emergency-response and resource management simulator, an interactive
            operating-system model and file-based applications. I also enjoy designing responsive web experiences.
          </p>
          <p className="mt-5 text-[15px] leading-[1.9] text-muted">
            Outside the classroom, student outreach at <strong className="text-fg">Success Factor</strong> and
            customer-facing work at <strong className="text-fg">Mindbridge</strong> have strengthened my communication,
            teamwork and problem-solving skills. I'm currently exploring AI safety, cybersecurity, DevOps,
            DevSecOps, cloud technologies and automation as future areas of growth.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {principles.map(({ title, text, icon: Icon }) => (
              <div key={title} className="glass-card p-5">
                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-gold/10 text-gold">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
