import { about } from "@/data/site";

export function About() {
  return (
    <section id="about" className="section bg-surface">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <p className="eyebrow text-brand">About me</p>
          <h2 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-tight text-balance text-ink md:text-5xl">
            {about.heading.lead} <span className="gradient-text">{about.heading.accent}</span>
          </h2>
        </div>

        <div className="md:col-span-7">
          <div className="space-y-5 text-lg leading-relaxed text-slate-600">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <ol className="mt-10 grid gap-4 sm:grid-cols-3">
            {about.pillars.map((pillar, i) => (
              <li key={pillar.title} className="card p-5">
                <span className="text-xs font-bold tracking-[0.14em] text-brand">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3 text-lg font-semibold text-ink">{pillar.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{pillar.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
