import { certification, publication } from "@/data/research";
import { SectionHeader } from "../ui/SectionHeader";
import { ArrowUpRight } from "../ui/icons";

export function Research() {
  return (
    <section id="research" className="section bg-surface">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeader eyebrow="Research & certification" title="Published work" />

        <article className="overflow-hidden rounded-3xl bg-ink text-white shadow-[0_30px_60px_-30px_rgba(15,23,42,0.6)]">
          <div className="p-6 md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-blue-500/15 px-3 py-1 font-semibold uppercase tracking-[0.14em] text-blue-300">Publication</span>
                <span className="text-slate-400">{publication.date}</span>
              </div>
              <span className="text-slate-400">{publication.venue}</span>
            </div>

            <h3 className="mt-6 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-balance md:text-4xl">{publication.title}</h3>
            <p className="mt-5 max-w-3xl leading-relaxed text-slate-300">{publication.description}</p>
            <p className="mt-5 text-sm text-slate-400">{publication.authors.join(" · ")}</p>

            <dl className="mt-8 grid grid-cols-3 divide-x divide-white/10 border-y border-white/10">
              {publication.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse px-3 py-5 text-center sm:px-6">
                  <dt className="mt-1 text-xs text-slate-400 sm:text-sm">{s.label}</dt>
                  <dd className="text-2xl font-semibold tracking-tight sm:text-3xl">{s.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={publication.paperHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 self-start rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-blue-50"
              >
                Read paper
                <span className="sr-only"> (PDF, opens in a new tab)</span>
                <ArrowUpRight />
              </a>
              <p className="text-xs uppercase tracking-[0.14em] text-slate-500">{publication.topics.join(" · ")}</p>
            </div>
          </div>
        </article>

        <article id="certification" className="card mt-6 flex flex-col gap-6 p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <div className="flex items-center gap-3 text-xs">
              <span className="font-semibold uppercase tracking-[0.14em] text-brand">Certification</span>
              <span className="text-slate-400">{certification.year}</span>
            </div>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink">{certification.title}</h3>
            <p className="mt-1 text-sm font-medium text-slate-500">
              {certification.issuer} · {certification.date}
            </p>
            <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">{certification.description}</p>
          </div>
          <a
            href={certification.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary shrink-0 self-start md:self-center"
          >
            View certificate
            <span className="sr-only"> (PDF, opens in a new tab)</span>
            <ArrowUpRight />
          </a>
        </article>
      </div>
    </section>
  );
}
