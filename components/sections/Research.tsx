import { certification, publication } from "@/data/research";
import { SectionHeader } from "../ui/SectionHeader";
import { ArrowUpRight } from "../ui/icons";

export function Research() {
  return (
    <section id="research" className="section bg-surface">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeader eyebrow="Research & certification" title="Published work" />

        <article className="overflow-hidden rounded-3xl bg-ink text-white shadow-[0_30px_60px_-30px_rgba(15,23,42,0.6)]">
          <div className="grid gap-10 p-6 md:grid-cols-12 md:p-10">
            <div className="md:col-span-7">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="rounded-full bg-blue-500/15 px-3 py-1 font-semibold uppercase tracking-[0.14em] text-blue-300">Publication</span>
                <span className="text-slate-400">{publication.date}</span>
              </div>
              <h3 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-balance md:text-4xl">{publication.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{publication.venue}</p>
              <p className="mt-5 leading-relaxed text-slate-300">{publication.description}</p>
              <p className="mt-6 text-sm text-slate-400">{publication.authors.join(" · ")}</p>
              <a
                href={publication.paperHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-blue-50"
              >
                Read paper
                <span className="sr-only"> (PDF, opens in a new tab)</span>
                <ArrowUpRight />
              </a>
            </div>

            <dl className="grid gap-3 self-center md:col-span-5">
              {publication.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse rounded-2xl text-center border border-white/10 bg-white/[0.04] px-5 py-4">
                  <dt className="text-sm text-slate-400">{s.label}</dt>
                  <dd className="text-3xl font-semibold tracking-tight">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="border-t border-white/10 px-6 py-4 text-xs uppercase tracking-[0.14em] text-slate-500 md:px-10">
            {publication.topics.join(" · ")}
          </p>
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
