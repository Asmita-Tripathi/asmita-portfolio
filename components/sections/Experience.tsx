import { experience } from "@/data/experience";
import { SectionHeader } from "../ui/SectionHeader";
import { Tag } from "../ui/Tag";

export function Experience() {
  return (
    <section id="experience" className="section bg-surface">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeader eyebrow="Experience" title="Where I've worked" />

        <ol className="relative space-y-6 border-l border-slate-200 pl-6 md:pl-10">
          {experience.map((job) => (
            <li key={job.company} className="relative">
              <span className="absolute -left-[1.85rem] top-7 h-3 w-3 rounded-full border-2 border-white bg-brand ring-4 ring-blue-100 md:-left-[2.85rem]" aria-hidden="true" />
              <article className="card p-6 md:p-8">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-ink md:text-2xl">{job.company}</h3>
                    <p className="mt-1 font-medium text-brand">{job.role}</p>
                  </div>
                  <p className="shrink-0 text-sm font-medium text-slate-500">{job.dates}</p>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tools used">
                  {job.stack.map((s) => (
                    <li key={s}>
                      <Tag>{s}</Tag>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 space-y-3 leading-relaxed text-slate-600">
                  {job.summary.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                {job.highlights && (
                  <dl className="mt-6 grid gap-3 sm:grid-cols-2">
                    {job.highlights.map((h) => (
                      <div key={h.label} className="flex flex-col-reverse rounded-2xl bg-blue-50/70 px-4 py-3">
                        <dt className="text-sm text-slate-600">{h.label}</dt>
                        <dd className="text-2xl font-semibold text-brand">{h.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
