import { certification } from "@/data/research";
import { SectionHeader } from "../ui/SectionHeader";
import { ArrowUpRight } from "../ui/icons";

export function Certification() {
  return (
    <section id="certification" className="section bg-white">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeader eyebrow="Certification" title={`Certified by ${certification.issuer}`} />

        <article className="mx-auto flex max-w-4xl flex-col items-center gap-8 rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-sky-50 p-6 text-center shadow-[0_20px_50px_-25px_rgba(37,99,235,0.35)] md:flex-row md:p-10 md:text-left">
          <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-3xl bg-ink text-white shadow-lg" aria-hidden="true">
            <svg viewBox="0 0 48 48" className="h-14 w-14" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <circle cx="24" cy="19" r="11" />
              <path d="m19.5 19 3 3 6-6" stroke="#38bdf8" />
              <path d="M17 28.5 14 42l10-5 10 5-3-13.5" />
            </svg>
          </div>

          <div className="flex-1">
            <p className="text-sm font-semibold text-brand">
              {certification.issuer} · {certification.date}
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink md:text-3xl">{certification.title}</h3>
            <p className="mt-3 leading-relaxed text-slate-600">{certification.description}</p>
            <a
              href={certification.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-6"
            >
              View certificate
              <span className="sr-only"> (PDF, opens in a new tab)</span>
              <ArrowUpRight />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
