import { contact, site } from "@/data/site";
import { CopyEmail } from "../ui/CopyEmail";
import { Logo } from "../ui/Logo";
import { ArrowUpRight } from "../ui/icons";

export function Contact() {
  return (
    <section id="contact" className="section dark-bg text-white">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto max-w-4xl text-center">
        <p className="eyebrow text-blue-300">Get in touch</p>
        <h2 className="mt-3 text-[clamp(2.5rem,7vw,5rem)] font-semibold leading-[1] tracking-[-0.035em] text-balance">
          {contact.heading.lead} <span className="gradient-text">{contact.heading.accent}</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{contact.text}</p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center">
          <a href={`mailto:${site.email}`} className="inline-flex max-w-full items-center gap-2 break-all rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-blue-50 sm:text-base">
            {site.email}
          </a>
          <CopyEmail email={site.email} />
          {site.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-white/40 hover:text-white"
            >
              {s.label}
              <ArrowUpRight />
            </a>
          ))}
        </div>
        </div>

        <footer className="mt-20 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Logo className="h-7 w-7" />
            <span>© {new Date().getFullYear()} {site.name}</span>
          </div>
          <span>Built with Next.js</span>
        </footer>
      </div>
    </section>
  );
}
