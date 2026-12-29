import { projects } from "@/data/projects";
import { SectionHeader } from "../ui/SectionHeader";
import { Tag } from "../ui/Tag";
import { ArrowUpRight, Check } from "../ui/icons";

export function Projects() {
  return (
    <section id="work" className="section dark-bg text-white">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeader eyebrow="Projects" title="Selected work" tone="dark" />

        <ul className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <li key={project.number}>
              <article className="group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-blue-400/40 hover:bg-white/[0.05] md:p-8">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-[0.16em] text-blue-300">{project.category}</span>
                  <span className="font-mono text-slate-500">{project.number}</span>
                </div>

                <h3 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">{project.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-300">{project.description}</p>

                <ul className="mt-6 space-y-2.5">
                  {project.metrics.map((m) => (
                    <li key={m} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                      {m}
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
                  {project.tags.map((t) => (
                    <li key={t}>
                      <Tag tone="dark">{t}</Tag>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <a
                    href={project.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-blue-50"
                  >
                    {project.link.label}
                    <span className="sr-only"> for {project.title} (opens in a new tab)</span>
                    <ArrowUpRight />
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
