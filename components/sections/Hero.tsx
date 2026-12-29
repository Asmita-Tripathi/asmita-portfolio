import Image from "next/image";
import { site, stats } from "@/data/site";
import { ArrowRight } from "../ui/icons";

export function Hero() {
  const [first, ...rest] = site.name.split(" ");

  return (
    <section id="home" className="hero-bg relative overflow-hidden pt-28 md:pt-36">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 md:grid-cols-12 md:px-8 md:pb-24">
        <div className="md:col-span-7">
          <p className="fade-up inline-flex items-center gap-2.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-medium text-emerald-700">
            <span className="status-dot" aria-hidden="true" />
            Open to opportunities
          </p>

          <h1 className="fade-up delay-1 mt-6 text-[clamp(3rem,9vw,6.25rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-ink">
            {first}
            <br />
            <span className="gradient-text">{rest.join(" ")}.</span>
          </h1>

          <p className="fade-up delay-2 mt-6 max-w-xl text-lg leading-relaxed text-slate-600 md:text-xl">
            {site.tagline}
          </p>

          <ul className="fade-up delay-2 mt-6 flex flex-wrap gap-2" aria-label="Focus areas">
            {site.focusAreas.map((area) => (
              <li key={area} className="rounded-full border border-slate-200 bg-white/70 px-3.5 py-1.5 text-sm text-slate-700">
                {area}
              </li>
            ))}
          </ul>

          <div className="fade-up delay-3 mt-9 flex flex-wrap gap-3">
            <a href="#work" className="btn-primary">
              Explore my work
              <ArrowRight />
            </a>
            <a href="#contact" className="btn-secondary">
              Let&apos;s connect
            </a>
          </div>
        </div>

        <div className="fade-up delay-2 md:col-span-5">
          <div className="relative mx-auto w-full max-w-[22rem]">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-blue-200/60 via-sky-100/40 to-indigo-200/60 blur-2xl" aria-hidden="true" />
            <Image
              src={site.photo.src}
              alt={site.photo.alt}
              width={560}
              height={560}
              priority
              sizes="(min-width: 768px) 22rem, 80vw"
              className="relative aspect-square w-full rounded-[2rem] border-4 border-white object-cover shadow-[0_30px_60px_-20px_rgba(15,23,42,0.35)]"
            />
          </div>
        </div>
      </div>

      <div className="border-y border-slate-200/80 bg-white/70 backdrop-blur">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-5 py-8 md:grid-cols-4 md:px-8">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse text-center">
              <dt className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">{s.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
