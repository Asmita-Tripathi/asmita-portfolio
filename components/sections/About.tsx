import { about } from "@/data/site";

export function About() {
  return (
    <section id="about" className="section bg-surface">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <header className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-brand">About me</p>
          <h2 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-tight text-balance text-ink md:text-5xl">
            {about.heading.lead} <span className="gradient-text">{about.heading.accent}</span>
          </h2>
        </header>

        <div className="mx-auto mt-10 max-w-3xl space-y-5 text-lg leading-relaxed text-slate-600">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <ol className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-3">
          {about.pillars.map((pillar, i) => (
            <li key={pillar.title} className="card p-6 text-center">
              <span className="text-xs font-bold tracking-[0.14em] text-brand">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-3 text-lg font-semibold text-ink">{pillar.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{pillar.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
