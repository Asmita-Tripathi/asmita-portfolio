import { skills } from "@/data/skills";
import { SectionHeader } from "../ui/SectionHeader";

export function Skills() {
  return (
    <section id="skills" className="section bg-white">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeader eyebrow="Toolkit" title="Technologies I use to build, analyze, and improve." />

        <div className="grid gap-5 md:grid-cols-2">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group} className="card p-6 text-center md:p-7">
              <h3 className="text-lg font-semibold text-ink">{group}</h3>
              <ul className="mt-5 flex flex-wrap justify-center gap-2">
                {items.map((skill) => (
                  <li key={skill} className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm text-slate-700 transition-colors hover:bg-blue-50 hover:text-brand">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
